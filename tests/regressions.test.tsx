import 'fake-indexeddb/auto';
import { readFileSync } from 'node:fs';
import { render } from 'preact';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

/** Каждый тест соответствует найденной ошибке и падал до её исправления. */

const engine = { analyse: vi.fn(), dispose: vi.fn() };
vi.mock('../src/core/stockfishWorker', () => ({
  loadEngineFiles: vi.fn(async () => ({})),
  StockfishEngine: { create: vi.fn(async () => engine) },
}));
const maia = {
  predict: vi.fn(async (queries: { legalMoves: { uci: string; san: string }[] }[]) =>
    queries.map(({ legalMoves }) =>
      legalMoves.map((move) => ({ ...move, probability: 1 / legalMoves.length, source: 'maia' as const })))),
};
const createMaia = vi.fn(async () => maia);
vi.mock('../src/core/maiaWorker', () => ({ MaiaEngine: { create: () => createMaia() } }));

const { lichessGames } = await import('../src/adapters/apiImporter');
const { captureGame, gameFromMoveList } = await import('../src/adapters/chesscomDom');
const { parsePage } = await import('../src/adapters/chesscomPage');
const { askCoach, inventedMoves } = await import('../src/core/byokLlm');
const { evalText } = await import('../src/core/evalText');
const { isTrueSacrifice } = await import('../src/core/exchange');
const { explainMove } = await import('../src/core/explainerRu');
const { gameFromMoves, gameFromPgn } = await import('../src/core/game');
const { analyzeGame } = await import('../src/core/gameAnalyzer');
const { exportBackup, gameIdOf, importBackup, saveReview } = await import('../src/core/library');
const { mergePredictions, parseExplorer } = await import('../src/core/lichessExplorer');
const { classifyFull, winPctFromScore } = await import('../src/core/metrics');
const { AnalysisSession } = await import('../src/core/session');
const { normalizeFen } = await import('../src/core/positionAnalysis');
const { shareReview } = await import('../src/core/siteBridge');
const { getFinds } = await import('../src/core/storage');
const { ProMetricsCard } = await import('../src/ui/ProMetricsCard');
import type { StoredReview } from '../src/core/library';
import type { AnalyzedMove, EngineLine, HumanPrediction, MoveBadge } from '../src/core/types';
import type { UciLine } from '../src/core/uci';

const line = (pvSan: string[], pvUci: string[], score: Partial<EngineLine> = {}): EngineLine => ({
  multipv: 1, scoreCp: 20, mateIn: null, winPct: 52, pvSan, pvUci, ...score,
});

function reviewOf(pgn: string, badges: MoveBadge[], savedAt: number): StoredReview {
  const game = gameFromPgn(pgn);
  return {
    id: gameIdOf(game), savedAt, profile: 'fast', game,
    opening: { bookPlies: 0, eco: null, nameRu: null },
    accuracy: { white: 90, black: 90 }, ratings: { white: 1500, black: 1500 },
    moves: game.moves.map((move, i): AnalyzedMove => ({
      ply: move.ply, color: move.color, fenBefore: move.fenBefore, fenAfter: move.fenAfter,
      playedUci: move.uci, playedSan: move.san, bestUci: move.uci, bestSan: move.san,
      linesBefore: [line([move.san], [move.uci])], evalAfter: line([], []), winLossPct: 0, accuracy: 100,
      badge: badges[i] ?? 'best', isKeyMoment: false,
      pro: { humanFindPct: 5, sharpness: 50, moveRatingDelta: 0, amateurTopMoves: [] },
    })),
  };
}

function stubTampermonkey(): Map<string, unknown> {
  const store = new Map<string, unknown>();
  vi.stubGlobal('GM_getValue', (key: string, fallback: unknown) => store.get(key) ?? fallback);
  vi.stubGlobal('GM_setValue', (key: string, value: unknown) => store.set(key, structuredClone(value)));
  return store;
}

const visit = (url: string) =>
  (window as unknown as { happyDOM: { setURL(url: string): void } }).happyDOM.setURL(url);

beforeEach(async () => {
  await getFinds();
  await new Promise<void>((resolve) => {
    const open = indexedDB.open('chess-pro-coach');
    open.onsuccess = () => {
      const db = open.result;
      const transaction = db.transaction([...db.objectStoreNames], 'readwrite');
      for (const name of db.objectStoreNames) transaction.objectStore(name).clear();
      transaction.oncomplete = () => (db.close(), resolve());
    };
  });
  localStorage.clear();
  document.body.innerHTML = '';
  visit('http://localhost/');
  engine.analyse.mockReset();
  createMaia.mockImplementation(async () => maia);
});
afterEach(() => vi.unstubAllGlobals());

describe('2. Готовые ходы не пересоздаются на каждом шаге прогресса', () => {
  it('ссылка на посчитанный ход неизменна до Pro-прохода', async () => {
    engine.analyse.mockImplementation(async () => [{ depth: 1, multipv: 1, cp: 0, mate: null, pv: ['a2a3'] }]);
    const session = new AnalysisSession();
    const seen = new Set<AnalyzedMove>();
    session.subscribe(() => {
      const [first] = session.state.moves;
      if (first && (session.state.status === 'analyzing' || session.state.status === 'loading-maia')) seen.add(first);
    });
    await session.start(gameFromPgn('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6'), { profile: 'fast', lichessToken: '' });
    expect(session.state.status).toBe('done');
    expect(seen.size).toBe(1);
  });
});

describe('3. Удалённая находка не возвращается', () => {
  const PGN = '1. e4 e5 2. Nf3 Nc6';
  it('через общее хранилище Tampermonkey', async () => {
    const store = stubTampermonkey();
    await saveReview(reviewOf(PGN, ['brilliant', 'best', 'brilliant'], 1), 'w');
    await saveReview(reviewOf(PGN, ['best', 'best', 'brilliant'], 2), 'w');
    expect((await getFinds()).map((find) => find.san)).toEqual(['Nf3']);
    expect((store.get('collection') as unknown[]).length).toBe(1);
    await saveReview(reviewOf(PGN, ['best', 'best', 'best'], 3), 'w');
    expect(await getFinds()).toEqual([]);
  });
  it('из старой резервной копии', async () => {
    await saveReview(reviewOf(PGN, ['brilliant'], 1), 'w');
    const old = JSON.stringify(await exportBackup());
    await saveReview(reviewOf(PGN, ['best'], 2), 'w');
    await importBackup(old);
    expect(await getFinds()).toEqual([]);
  });
});

describe('6. Пустой список ходов любителей', () => {
  const [move] = reviewOf('1. e4 e5', ['best'], 1).moves;
  it('не роняет объяснение и карточку', () => {
    expect(() => explainMove({ move: move!, previous: null, openingRu: null, tone: 'friendly', elo: 1400 })).not.toThrow();
    const root = document.createElement('div');
    expect(() => render(<ProMetricsCard move={move!} elo={1400} message="" />, root)).not.toThrow();
    expect(root.textContent).toContain('Нашли бы');
  });
  it('испорченные метрики не проходят импорт', async () => {
    const review = reviewOf('1. e4 e5', [], 1);
    (review.moves[0]!.pro as unknown as { amateurTopMoves: unknown }).amateurTopMoves = null;
    const backup = { format: 'chess-pro-coach', version: 1, reviews: [review] };
    expect((await importBackup(JSON.stringify(backup))).reviews).toBe(0);
  });
});

describe('7. PGN с доски страницы содержит игроков и результат', () => {
  it('на сайте партия узнаётся как та же самая', () => {
    visit('https://www.chess.com/play/computer');
    document.body.innerHTML = `
      <div class="player-component player-top"><a class="user-username-component">Бот</a><span class="user-tagline-rating">(1200)</span></div>
      <wc-chess-board></wc-chess-board>
      <div class="player-component player-bottom"><a class="user-username-component">Atallum</a><span class="user-tagline-rating">(1393)</span></div>
      <wc-simple-move-list><span class="game-result">1-0</span></wc-simple-move-list>`;
    Object.assign(document.querySelector('wc-chess-board')!, { game: { getPGN: () => '1. e4 e5 2. Nf3' } });
    const game = captureGame()!;
    expect(game).toMatchObject({ source: 'chesscom-board', white: { name: 'Atallum', rating: 1393 }, result: '1-0' });
    const received = gameFromPgn(game.pgn);
    expect(received).toMatchObject({ white: game.white, black: game.black, result: '1-0' });
    expect(gameIdOf(received)).toBe(gameIdOf(game));
  });
});

describe('8. На сайт уходит настоящая глубина и только полный разбор', () => {
  const run = async () => {
    const store = stubTampermonkey();
    engine.analyse.mockImplementation(async () => [{ depth: 1, multipv: 1, cp: 0, mate: null, pv: ['a2a3'] }]);
    const session = new AnalysisSession();
    await session.start(gameFromPgn('1. e4 e5'), { profile: 'deep', lichessToken: '' });
    shareReview(session.state);
    return store.get('pendingReview') as StoredReview | undefined;
  };
  it('профиль сохраняется', async () => expect((await run())?.profile).toBe('deep'));
  it('разбор без Maia не передаётся', async () => {
    createMaia.mockRejectedValue(new Error('сеть'));
    expect(await run()).toBeFalsy();
  });
});

describe('10. Отменённые партии Lichess', () => {
  const game = (id: string, change = {}) => JSON.stringify({
    id, variant: 'standard', speed: 'blitz', status: 'mate', winner: 'white', lastMoveAt: 100, pgn: '1. e4 e5 1-0',
    players: { white: { user: { name: 'A' } }, black: { user: { name: 'B' } } }, ...change,
  });
  it('не показываются как ничья', async () => {
    const body = [game('a', { status: 'aborted', winner: undefined }), game('b', { status: 'noStart' }), game('c')];
    vi.stubGlobal('fetch', async () => new Response(body.join('\n')));
    expect((await lichessGames('Nick', 't')).games.map((item) => item.id)).toEqual(['https://lichess.org/c']);
  });
  it('если вся страница отфильтрована, загружается следующая', async () => {
    const pages = [Array.from({ length: 30 }, (_, i) => game(`v${i}`, { variant: 'atomic' })), [game('z')]];
    vi.stubGlobal('fetch', async () => new Response((pages.shift() ?? []).join('\n')));
    expect((await lichessGames('Nick', 't')).games).toHaveLength(1);
  });
});

describe('11. ИИ', () => {
  const [move] = reviewOf('1. e4 e5', ['best'], 1).moves;
  it('превращение со взятием из анализа не считается выдуманным', () => {
    const known = { ...move!, bestSan: 'exd8=Q+' };
    expect(inventedMoves('Сильнее exd8=Q+ с выигрышем.', known)).toEqual([]);
    expect(inventedMoves('Сильнее exd8=N.', known)).toEqual(['exd8=N']);
  });
  it('старые модели Claude не получают неизвестных им параметров', async () => {
    const mock = vi.fn(async (_url: string, _init: RequestInit) =>
      Response.json({ stop_reason: 'end_turn', content: [{ type: 'text', text: 'Хорошо.' }] }));
    vi.stubGlobal('fetch', mock);
    const explanation = explainMove({
      move: { ...move!, pro: null }, previous: null, openingRu: null, tone: 'friendly', elo: 1400,
    });
    await askCoach({ provider: 'claude', apiKey: 'k', model: 'claude-haiku-4-5' }, move!, explanation, 'friendly', 1400);
    expect(JSON.parse(mock.mock.calls[0]![1].body as string)).not.toHaveProperty('output_config');
  });
});

describe('12. Категории ходов и жертвы', () => {
  const facts = {
    deltaW: 1, isEngineBest: false, winBefore: 60, winSecond: 45, winAfter: 59, isSacrifice: false, inBook: false,
    isRecapture: false, punishesError: false, humanProbability: 0.03, trickGain: null,
  };
  it('!!! и тихий !! только у первой линии движка', () => {
    expect(classifyFull(facts)).toBe('best');
    expect(classifyFull({ ...facts, winSecond: 51, humanProbability: 0.1 })).toBe('best');
    expect(classifyFull({ ...facts, isEngineBest: true })).toBe('trilliant');
  });
  it('ненужная жертва в выигранной позиции не блестящая, сильнейшая остаётся', () => {
    const won = { ...facts, winBefore: 99.6, winSecond: 99, winAfter: 97, deltaW: 2.6, isSacrifice: true };
    expect(classifyFull(won)).toBe('excellent');
    expect(classifyFull({ ...won, deltaW: 0, isEngineBest: true })).toBe('brilliant');
  });

  const sacrifice = (fen: string, uci: string, pvUci: string[]) => {
    const played = gameFromMoves({ source: 'pgn', moves: [uci, ...pvUci], headers: { FEN: fen } });
    const [first, ...rest] = played.moves;
    return isTrueSacrifice({ ...first!, evalAfter: line(rest.map((m) => m.san), pvUci) });
  };
  it('связанный защитник не защищает', () => {
    // Слон e2 связан с королём ладьёй e8, поэтому взятие коня c4 безнаказанно.
    expect(sacrifice('2r1r1k1/8/8/8/8/8/3NB3/4K3 w - - 0 1', 'd2c4', ['c8c4', 'e1f2'])).toBe(true);
  });
  it('отыгрыш после промежуточного шаха это не жертва', () => {
    const start = gameFromPgn('1. e4 e5 2. Nf3 d6 3. Bc4 Bg4 4. O-O a6').moves.at(-1)!.fenAfter;
    expect(sacrifice(start, 'c4f7', ['e8f7', 'f3g5', 'f7e8', 'd1g4'])).toBe(false);
  });
  it('отклонённая жертва остаётся жертвой при размене на другом фланге', () => {
    expect(sacrifice('6k1/5ppp/p7/2p5/3P4/2N1P3/8/6K1 w - - 0 1', 'c3b5', ['c5d4', 'e3d4'])).toBe(true);
  });

  it('ошибочная оценка после слабого хода тоже перепроверяется, а прогресс не замирает', async () => {
    const game = gameFromPgn('1. h4');
    const progress: number[] = [];
    const engines = Array.from({ length: 2 }, () => ({
      analyse: async ({ movesUci, depth }: { movesUci: string[]; depth: number }): Promise<UciLine[]> => {
        const deep = depth > 14;
        // После 1. h4 движок на малой глубине ошибочно видит решающий перевес белых.
        const cp = movesUci.length === 1 ? (deep ? 150 : -600) : 0;
        return [{ depth, multipv: 1, cp, mate: null, pv: [movesUci.length === 1 ? 'e7e5' : 'e2e4'] }];
      },
    }));
    const { moves } = await analyzeGame(game, engines, {
      profile: 'fast', signal: new AbortController().signal,
      onProgress: (done, total) => progress.push(done / total),
    });
    expect(moves[0]!.evalAfter.scoreCp).toBe(-150);
    expect(moves[0]!.badge).toBe('mistake');
    expect(progress.filter((value) => value === 1)).toHaveLength(1);
  });
});

describe('14. Смесь Maia и Lichess остаётся распределением вероятностей', () => {
  it('сумма равна единице, даже если Explorer вернул не все партии', () => {
    const maiaMoves: HumanPrediction[] = [
      { uci: 'e2e4', san: 'e4', probability: 0.6, source: 'maia' },
      { uci: 'd2d4', san: 'd4', probability: 0.4, source: 'maia' },
    ];
    const stats = parseExplorer(
      { white: 500, draws: 0, black: 500, moves: [{ uci: 'e2e4', white: 300, draws: 0, black: 300 }] },
      ['e2e4', 'd2d4'],
    )!;
    const sum = mergePredictions(maiaMoves, stats).reduce((total, item) => total + item.probability, 0);
    expect(sum).toBeCloseTo(1);
  });
});

describe('15. «Как продолжить» показывает продолжение', () => {
  it('даже если линия до хода оборвана на нём самом', () => {
    const [move] = reviewOf('1. e4 e5', ['best'], 1).moves;
    const short = { ...move!, pro: null, evalAfter: line(['e5', 'Nf3'], ['e7e5', 'g1f3']) };
    const { sections } = explainMove({ move: short, previous: null, openingRu: null, tone: 'friendly', elo: 1400 });
    expect(sections.find(({ title }) => title === 'Как продолжить')!.text).toContain('1. e4 e5 2. Nf3');
  });
});

describe('16–18. Часы, мат, русская запись', () => {
  it('часы округляются с переносом', () => {
    const game = gameFromMoves({ source: 'chesscom-api', moves: ['e4', 'e5'], headers: {}, clocksSec: [59.96, 3599.97] });
    expect(game.pgn).toContain('[%clk 0:01:00]');
    expect(game.pgn).toContain('[%clk 1:00:00]');
  });
  it('мат на доске: победитель определяется по оценке, а не по стороне', () => {
    const mated = line([], [], { scoreCp: null, mateIn: 0, winPct: winPctFromScore({ cp: null, mate: 0 }) });
    expect(evalText(mated, 'w')).toBe('0-1');
    expect(evalText({ ...mated, winPct: 100 }, 'w')).toBe('1-0');
  });
  it('русские буквы фигур в списке ходов', () => {
    const ply = (text: string) => `<div class="main-line-ply"><span class="node-highlight-content">${text}</span></div>`;
    document.body.innerHTML = `<wc-simple-move-list>${['е4', 'e5', 'Кf3', 'Кc6', 'Сb5', 'Сc5', '0-0', 'Фf6', 'Лe1', 'Крf8'].map(ply).join('')}</wc-simple-move-list>`;
    expect(gameFromMoveList(document)?.moves.map((move) => move.san)).toEqual([
      'e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Bc5', 'O-O', 'Qf6', 'Re1', 'Kf8',
    ]);
  });
  it('старый адрес заочной партии', () => {
    expect(parsePage('/daily/game/123')).toEqual({ kind: 'game', game: { type: 'daily', id: '123' } });
  });
});

describe('Невозможная позиция FEN', () => {
  it('отклоняется до запуска движка: Stockfish на ней падает', () => {
    expect(() => normalizeFen('4k3/8/8/8/8/4q3/8/r3K2R b K - 0 1')).toThrow('белый король под шахом');
    expect(normalizeFen('4k3/8/8/8/8/4q3/8/4K3 w - - 0 1')).toContain(' w ');
  });
});

describe('20. Сборка', () => {
  it('версия onnxruntime-web закреплена и совпадает со скачиваемым wasm', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { dependencies: Record<string, string> };
    const url = readFileSync('src/core/maiaWorker.ts', 'utf8').match(/onnxruntime-web@([\d.]+)\//)![1];
    expect(pkg.dependencies['onnxruntime-web']).toBe(url);
  });
  it('скрипту разрешены все адреса, с которых он берёт портреты', () => {
    const header = readFileSync('dist/chess-pro-coach.user.js', 'utf8').slice(0, 3000);
    expect(header).toMatch(/@connect\s+chess\.com$/m);
  });
  it('service worker при сбое сети отвечает ошибкой, а не undefined', async () => {
    const listeners = new Map<string, (event: unknown) => void>();
    const self = { addEventListener: (type: string, fn: (event: unknown) => void) => listeners.set(type, fn) };
    const run = new Function('self', 'window', 'fetch', 'console', readFileSync('public/coi-serviceworker.js', 'utf8'));
    run(self, undefined, () => Promise.reject(new Error('нет сети')), { error: () => undefined });
    let answer: Promise<Response> | undefined;
    listeners.get('fetch')!({ request: { cache: 'default', mode: 'cors' }, respondWith: (value: Promise<Response>) => (answer = value) });
    expect(await answer).toBeInstanceOf(Response);
  });
  it('service worker не включает режим credentialless, которого нет в Safari', () => {
    const posted: { type: string; value: boolean }[] = [];
    const window = { crossOriginIsolated: true, location: { reload: () => undefined } };
    const navigator = { serviceWorker: { controller: { postMessage: (m: { type: string; value: boolean }) => posted.push(m) } } };
    new Function('window', 'navigator', readFileSync('public/coi-serviceworker.js', 'utf8'))(window, navigator);
    expect(posted.find((message) => message.type === 'coepCredentialless')?.value).not.toBe(true);
  });
});
