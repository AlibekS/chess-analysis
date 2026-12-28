import 'fake-indexeddb/auto';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { chessComGames, gameByLink, lichessGames, parseGameLink } from '../src/adapters/apiImporter';
import { gameFromMoves, gameFromPgn } from '../src/core/game';
import {
  exportBackup,
  gameIdOf,
  importBackup,
  NO_NICKS,
  ownSide,
  saveReview,
  syncSharedFinds,
  type Find,
  type StoredReview,
} from '../src/core/library';
import { looksLikeFen, normalizeFen } from '../src/core/positionAnalysis';
import { handoffUrl, readHandoff } from '../src/core/site';
import { getFinds, getReview, getReviews, HISTORY_LIMIT, putFinds, putReviews } from '../src/core/storage';
import type { AnalyzedMove, EngineLine, MoveBadge } from '../src/core/types';

const PGN = `[White "Atallum"]
[Black "Соперник"]
[Result "1-0"]
[Date "2026.12.20"]
[WhiteElo "1393"]

1. e4 {[%clk 0:04:59.9]} 1... e5 {[%clk 0:04:58]} 2. Nf3 {[%clk 0:04:50]} 2... Nc6 {[%clk 0:04:40]} 1-0`;

const line = (count: number): EngineLine => ({
  multipv: 1, scoreCp: 20, mateIn: null, winPct: 52,
  pvUci: Array(count).fill('a2a3'), pvSan: Array(count).fill('a3'),
});

function review(pgn = PGN, badges: MoveBadge[] = ['brilliant', 'brilliant', 'trilliant', 'best'], savedAt = 1): StoredReview {
  const game = gameFromPgn(pgn);
  const moves: AnalyzedMove[] = game.moves.map((move, i) => ({
    ply: move.ply, color: move.color, fenBefore: move.fenBefore, fenAfter: move.fenAfter,
    playedUci: move.uci, playedSan: move.san, bestUci: move.uci, bestSan: move.san,
    linesBefore: [line(25)], evalAfter: line(25), winLossPct: 0, accuracy: 100,
    badge: badges[i] ?? 'best', isKeyMoment: true,
    pro: { humanFindPct: 3, sharpness: 60, moveRatingDelta: 50, amateurTopMoves: [] },
  }));
  return {
    id: gameIdOf(game), savedAt, profile: 'fast', game, moves,
    opening: { bookPlies: 0, eco: null, nameRu: null },
    accuracy: { white: 99, black: 80 }, ratings: { white: 1500, black: 1300 },
  };
}

const wipe = () =>
  new Promise<void>((resolve) => {
    const open = indexedDB.open('chess-pro-coach');
    open.onsuccess = () => {
      const db = open.result;
      const names = [...db.objectStoreNames];
      if (names.length === 0) return resolve();
      const transaction = db.transaction(names, 'readwrite');
      names.forEach((name) => transaction.objectStore(name).clear());
      transaction.oncomplete = () => (db.close(), resolve());
    };
  });

beforeEach(async () => {
  await getReviews();
  await wipe();
  localStorage.clear();
});
afterEach(() => vi.unstubAllGlobals());

describe('коллекция и история', () => {
  it('сохраняет находки только владельца, со статистикой и датой', async () => {
    expect(await saveReview(review(), 'w')).toBe(2);
    const finds = await getFinds();
    expect(finds.map((find) => find.san).sort()).toEqual(['Nf3', 'e4']);
    expect(finds.find((find) => find.san === 'Nf3')).toMatchObject({
      badge: 'trilliant', player: 'Atallum', date: '2026-12-20', humanFindPct: 3, sharpness: 60,
    });
  });
  it('повторный разбор обновляет находки партии, а не дублирует', async () => {
    await saveReview(review(), 'w');
    await saveReview(review(PGN, ['best', 'best', 'brilliant', 'best'], 2), 'w');
    expect((await getFinds()).map((find) => find.badge)).toEqual(['brilliant']);
    expect(await getReviews()).toHaveLength(1);
  });
  it('в историю попадают укороченные варианты', async () => {
    const item = review();
    await saveReview(item, null);
    expect((await getReview(item.id))!.moves[0]!.evalAfter.pvSan).toHaveLength(10);
    expect(await getFinds()).toEqual([]);
  });
  it(`хранит последние ${HISTORY_LIMIT} партий`, async () => {
    const base = review();
    await putReviews(Array.from({ length: HISTORY_LIMIT + 5 }, (_, i) => ({ ...base, id: `g${i}`, savedAt: i })));
    const all = await getReviews();
    expect(all).toHaveLength(HISTORY_LIMIT);
    expect(all[0]!.id).toBe(`g${HISTORY_LIMIT + 4}`);
    expect(all.at(-1)!.id).toBe('g5');
  });
  it('владелец определяется по нику, а без ника по нижней стороне доски', () => {
    const { game } = review();
    expect(ownSide(game, { ...NO_NICKS, chesscom: 'atallum' }, 'b')).toBe('w');
    expect(ownSide(game, { ...NO_NICKS, chesscom: 'Другой' }, 'b')).toBeNull();
    expect(ownSide(game, NO_NICKS, 'b')).toBe('b');
  });
});

describe('экспорт и импорт', () => {
  it('переносит данные на чистый компьютер, но не ключи', async () => {
    await saveReview(review(), 'w');
    localStorage.setItem('cpc:nicks', JSON.stringify({ chesscom: 'Atallum', lichess: '' }));
    localStorage.setItem('cpc:lichessToken', '"секретный-токен"');
    localStorage.setItem('cpc:llm', '{"apiKey":"секретный-ключ"}');
    const file = JSON.stringify(await exportBackup());
    expect(file).not.toContain('секретный');

    await wipe();
    localStorage.clear();
    expect(await importBackup(file)).toEqual({ finds: 2, reviews: 1 });
    expect(await getFinds()).toHaveLength(2);
    expect(localStorage.getItem('cpc:nicks')).toContain('Atallum');
    expect(await importBackup(file)).toEqual({ finds: 0, reviews: 0 });
  });
  it('более свежая запись не затирается старым файлом', async () => {
    await saveReview(review(PGN, ['best', 'best', 'brilliant'], 1), 'w');
    const old = JSON.stringify(await exportBackup());
    await saveReview(review(PGN, ['best', 'best', 'trilliant'], 5), 'w');
    await importBackup(old);
    expect((await getFinds())[0]!.badge).toBe('trilliant');
  });
  it('отвергает чужие и повреждённые файлы, пропускает негодные записи', async () => {
    await expect(importBackup('не json')).rejects.toThrow('JSON');
    await expect(importBackup('{"format":"другое"}')).rejects.toThrow('другой программы');
    await expect(importBackup('null')).rejects.toThrow('другой программы');
    await expect(importBackup('{"format":"chess-pro-coach","version":9}')).rejects.toThrow('новой версией');
    const broken = { format: 'chess-pro-coach', version: 1, finds: [{ id: 1 }, null], reviews: [{ id: 'x' }] };
    expect(await importBackup(JSON.stringify(broken))).toEqual({ finds: 0, reviews: 0 });
  });
});

describe('общая коллекция Chess.com и сайта', () => {
  it('объединяет находки в обе стороны', async () => {
    const store = new Map<string, unknown>();
    vi.stubGlobal('GM_getValue', (key: string, fallback: unknown) => store.get(key) ?? fallback);
    vi.stubGlobal('GM_setValue', (key: string, value: unknown) => store.set(key, value));
    await saveReview(review(), 'w');
    const [first] = store.get('collection') as Find[];
    store.set('collection', [{ ...first!, id: 'другая:1', gameId: 'другая', savedAt: 9 }]);
    await syncSharedFinds();
    expect(await getFinds()).toHaveLength(3);
    expect(store.get('collection')).toHaveLength(3);
  });
  it('без Tampermonkey ничего не делает', async () => {
    await putFinds([]);
    await syncSharedFinds();
    expect(localStorage.length).toBe(0);
  });
});

describe('передача партии на сайт', () => {
  it('партия с часами и кириллицей доходит без потерь', () => {
    const game = gameFromMoves({
      source: 'chesscom-api', moves: ['e2e4', 'e7e5'], clocksSec: [299.9, 0.4],
      headers: { White: 'Atallum', Black: 'Соперник', Result: '1-0' },
    });
    const url = new URL(handoffUrl(game, 'b'));
    expect(url.search).toBe('');
    const handoff = readHandoff(url.hash)!;
    expect(handoff).toMatchObject({ side: 'b', fromScript: true });
    const received = gameFromPgn(handoff.pgn);
    expect(received.moves.map((move) => move.clockSec)).toEqual([299.9, 0.4]);
    expect(gameIdOf(received)).toBe(gameIdOf(game));
    expect(readHandoff('#history')).toBeNull();
  });
});

describe('импорт партий', () => {
  const reply = (routes: Record<string, unknown>) => {
    const mock = vi.fn(async (url: string, _init?: RequestInit) => {
      const key = Object.keys(routes).find((part) => url.includes(part));
      const body = key === undefined ? undefined : routes[key];
      if (body === undefined) return new Response('{}', { status: 404 });
      return new Response(typeof body === 'string' ? body : JSON.stringify(body));
    });
    vi.stubGlobal('fetch', mock);
    return mock;
  };
  const entry = (id: number, rules = 'chess') => ({
    url: `https://www.chess.com/game/live/${id}`, pgn: PGN, rules, time_class: 'blitz', end_time: id,
    white: { username: 'Atallum', rating: 1393 }, black: { username: 'X', rating: 1390 },
  });

  it('Chess.com: свежие партии первыми, порциями, без вариантов шахмат', async () => {
    reply({
      '/games/archives': { archives: ['https://api.chess.com/m/01', 'https://api.chess.com/m/02'] },
      'm/02': { games: [entry(3), entry(4, 'chess960'), entry(5)] },
      'm/01': { games: Array.from({ length: 40 }, (_, i) => entry(100 + i)) },
    });
    const first = await chessComGames('Atallum');
    expect(first.games).toHaveLength(30);
    expect(first.games.slice(0, 2).map((game) => game.playedAt)).toEqual([5000, 3000]);
    const second = await first.more!();
    expect(second.games).toHaveLength(12);
    expect(second.more).toBeNull();
  });
  it('Chess.com: ссылка ищется в архиве игрока', async () => {
    reply({ '/games/archives': { archives: ['https://api.chess.com/m/01'] }, 'm/01': { games: [entry(7)] } });
    const link = parseGameLink('https://www.chess.com/game/live/7?move=3')!;
    expect((await gameByLink(link, 'Atallum')).white.name).toBe('Atallum');
    await expect(gameByLink(link, '')).rejects.toThrow('укажите ник');
    await expect(gameByLink({ site: 'chesscom', id: '8' }, 'Atallum')).rejects.toThrow('не найдена');
  });
  it('Lichess: токен в заголовке, идущие партии и варианты пропускаются', async () => {
    const game = (id: string, change = {}) => JSON.stringify({
      id, variant: 'standard', speed: 'rapid', status: 'mate', lastMoveAt: 5, winner: 'black', pgn: PGN,
      players: { white: { user: { name: 'A' }, rating: 1 }, black: { aiLevel: 3 } }, ...change,
    });
    const mock = reply({ '/api/games/user/': [game('a'), game('b', { status: 'started' }), game('c', { variant: 'atomic' })].join('\n') });
    const page = await lichessGames('A1', 'токен');
    expect(page.games).toMatchObject([{ id: 'https://lichess.org/a', result: '0-1', speedRu: 'рапид', black: { name: 'Stockfish, уровень 3' } }]);
    expect(mock.mock.calls[0]![1]!.headers).toMatchObject({ Authorization: 'Bearer токен' });
  });
  it('Lichess: без токена объясняет, что делать; идущую партию не отдаёт', async () => {
    reply({});
    await expect(lichessGames('A1', '')).rejects.toThrow('личным токеном');
    await expect(lichessGames('A1', 'т')).rejects.toThrow('не найден');
    reply({ '/game/export/': PGN.replaceAll('1-0', '*') });
    await expect(gameByLink({ site: 'lichess', id: 'abcdefgh' }, '')).rejects.toThrow('ещё идёт');
  });
  it('понимает ссылки', () => {
    expect(parseGameLink('https://lichess.org/TJxUmbWK/black#12')).toEqual({ site: 'lichess', id: 'TJxUmbWK' });
    expect(parseGameLink('https://lichess.org/TJxUmbWKabcd')).toEqual({ site: 'lichess', id: 'TJxUmbWK' });
    expect(parseGameLink('https://www.chess.com/analysis/game/live/123/review')).toEqual({ site: 'chesscom', id: '123' });
    expect(parseGameLink('Atallum')).toBeNull();
    expect(parseGameLink('https://example.com/game/live/1')).toBeNull();
  });
  it('отличает FEN от PGN', () => {
    expect(looksLikeFen('4k3/8/8/8/8/8/4P3/4K3 w - - 0 1')).toBe(true);
    expect(looksLikeFen('1. e4 e5')).toBe(false);
    expect(normalizeFen('4k3/8/8/8/8/8/4P3/4K3 b')).toBe('4k3/8/8/8/8/8/4P3/4K3 b - - 0 1');
    expect(() => normalizeFen('8/8/8/8/8/8/8/8 w')).toThrow('FEN');
    expect(() => normalizeFen('7k/5Q2/6K1/8/8/8/8/8 b')).toThrow('закончена');
  });
});
