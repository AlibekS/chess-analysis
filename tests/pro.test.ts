import 'fake-indexeddb/auto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Board } from '../src/core/board';
import { isTrueSacrifice } from '../src/core/exchange';
import { gameFromPgn } from '../src/core/game';
import { analyzeGame, type PositionEngine } from '../src/core/gameAnalyzer';
import {
  LichessExplorer,
  mergePredictions,
  parseExplorer,
  ratingGroup,
} from '../src/core/lichessExplorer';
import {
  encodePosition,
  legalProbabilities,
  moveIndex,
  TOKENS_PER_POSITION,
} from '../src/core/maiaEncoding';
import type { HumanQuery } from '../src/core/maiaWorker';
import { findOpening } from '../src/core/openingBook';
import { analyzePro, type HumanModel } from '../src/core/proAnalyzer';
import type { EngineLine, HumanPrediction } from '../src/core/types';
import { formatPercent, sharpnessLevel } from '../src/ui/ProMetricsCard';

afterEach(() => vi.unstubAllGlobals());

const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('кодирование Maia', () => {
  const encode = (...fens: string[]) => {
    const tokens = new Float32Array(TOKENS_PER_POSITION);
    encodePosition(fens, tokens);
    return tokens;
  };
  const at = (tokens: Float32Array, square: number, slot: number, channel: number) =>
    tokens[square * 96 + slot * 12 + channel];

  it('ставит фигуры на поля и дополняет историю первой позицией', () => {
    const tokens = encode(START);
    expect(tokens.reduce((sum, value) => sum + value, 0)).toBe(32 * 8);
    expect(at(tokens, 4, 7, 5)).toBe(1); // свой король на e1
    expect(at(tokens, 60, 0, 11)).toBe(1); // чужой король на e8
  });
  it('при ходе чёрных отражает доску', () => {
    const black = '4k3/8/8/8/8/8/P7/4K3 b - - 0 1';
    const tokens = encode(black);
    expect(at(tokens, 4, 7, 5)).toBe(1); // король чёрных виден на e1
    expect(at(tokens, 48, 7, 6)).toBe(1); // белая пешка a2 видна на a7 как чужая
  });
  it('номера ходов: отражение и превращения', () => {
    expect(moveIndex('a1b1', 'w')).toBe(1);
    expect(moveIndex('e7e5', 'b')).toBe(moveIndex('e2e4', 'w'));
    expect(moveIndex('a7a8q', 'w')).toBe(4096);
    expect(moveIndex('h2g1n', 'b')).toBe(4096 + 32 * 7 + 4 * 6 + 3);
  });
  it('вероятности легальных ходов в сумме дают единицу', () => {
    const result = legalProbabilities(new Float32Array([5, 1, 900, 1]), [0, 1, 3]);
    expect(result.reduce((sum, value) => sum + value, 0)).toBeCloseTo(1);
    expect(result[1]).toBeCloseTo(result[2]!);
  });
});

describe('жертвы', () => {
  it('размен на поле учитывает защиту и рентген', () => {
    const exchange = (fen: string) => Board.fromFen(fen).exchange('d6', 'w');
    // Ладья бьёт защищённую пешку: брать невыгодно.
    expect(exchange('4k3/2p5/3p4/8/8/8/8/3RK3 w - - 0 1')).toBe(0);
    // Сдвоенные ладьи против одной защиты: пешка + ладья за ладью.
    expect(exchange('3rk3/8/3p4/8/8/8/3R4/3RK3 w - - 0 1')).toBe(1);
  });

  const evalAfter = (pvSan: string[]): EngineLine => ({
    multipv: 1, scoreCp: 0, mateIn: null, winPct: 50, pvUci: [], pvSan,
  });
  const last = (pgn: string, pvSan: string[]) => {
    const move = gameFromPgn(pgn).moves.at(-1)!;
    return isTrueSacrifice({ ...move, evalAfter: evalAfter(pvSan) });
  };
  const OPERA =
    '1. e4 e5 2. Nf3 d6 3. d4 Bg4 4. dxe5 Bxf3 5. Qxf3 dxe5 6. Bc4 Nf6 7. Qb3 Qe7 8. Nc3 c6 9. Bg5 b5';

  it('фигура за две пешки и отдача ферзя являются жертвой', () => {
    expect(last(`${OPERA} 10. Nxb5`, ['cxb5', 'Bxb5+'])).toBe(true);
    expect(
      last(
        `${OPERA} 10. Nxb5 cxb5 11. Bxb5+ Nbd7 12. O-O-O Rd8 13. Rxd7 Rxd7 14. Rd1 Qe6 15. Bxd7+ Nxd7 16. Qb8+`,
        ['Nxb8', 'Rd8#'],
      ),
    ).toBe(true);
  });
  it('размен, гамбитная пешка и немедленный отыгрыш жертвой не являются', () => {
    expect(last('1. e4 e5 2. Nf3 Nc6 3. Bb5 a6 4. Bxc6', ['dxc6', 'O-O'])).toBe(false);
    expect(last('1. e4 e5 2. f4', ['exf4', 'Nf3'])).toBe(false);
    // Слон взят, но ферзь тут же отыгрывает фигуру.
    expect(last('1. e4 e5 2. Nf3 d6 3. Bb5+ c6 4. Qe2', ['cxb5', 'Qxb5+'])).toBe(true);
  });
});

describe('дебютная база', () => {
  it('называет дебют по-русски и узнаёт перестановку ходов', () => {
    const najdorf = findOpening(gameFromPgn('1. e4 c5 2. Nf3 d6 3. d4 cxd4 4. Nxd4 Nf6 5. Nc3 a6'));
    expect(najdorf).toEqual({
      bookPlies: 10,
      eco: 'B90',
      nameRu: 'Сицилианская защита: вариант Найдорфа',
    });
    const direct = findOpening(gameFromPgn('1. d4 d5 2. c4 e6'));
    const transposed = findOpening(gameFromPgn('1. c4 e6 2. d4 d5'));
    expect(transposed.nameRu).toBe(direct.nameRu);
  });
  it('останавливается на выходе из теории', () => {
    expect(findOpening(gameFromPgn('1. e4 e5 2. Ke2 a5 3. Kd3')).bookPlies).toBeLessThan(5);
  });
  it('в названиях нет латиницы', async () => {
    const { default: tsv } = await import('../assets/eco.tsv?raw');
    const names = tsv.split('\n').map((row) => row.split('\t')[1] ?? '');
    const foreign = names.filter((name) => /[a-z]{2,}/i.test(name.replace(/\d+[.…] ?\S+/g, '')));
    expect(foreign).toEqual([]);
  });
});

describe('Lichess Explorer', () => {
  const response = {
    white: 600, draws: 100, black: 300,
    moves: [
      { uci: 'e1h1', white: 400, draws: 50, black: 150 },
      { uci: 'd2d3', white: 200, draws: 50, black: 150 },
    ],
  };
  const maia: HumanPrediction[] = [
    { uci: 'd2d3', san: 'd3', probability: 0.9, source: 'maia' },
    { uci: 'e1g1', san: 'O-O', probability: 0.1, source: 'maia' },
  ];
  const legal = ['e1g1', 'd2d3'];

  it('понимает запись рокировки и смешивает статистику с прогнозом', () => {
    const stats = parseExplorer(response, legal)!;
    expect(stats).toEqual({ total: 1000, share: new Map([['e1g1', 0.6], ['d2d3', 0.4]]) });
    const merged = mergePredictions(maia, stats);
    expect(merged[0]).toMatchObject({ uci: 'd2d3', source: 'hybrid' });
    expect(merged[1]!.probability).toBeCloseTo(0.1 * (300 / 1300) + 0.6 * (1000 / 1300));
    expect(mergePredictions(maia, { ...stats, total: 99 })).toBe(maia);
    expect(parseExplorer({ error: 'x' }, legal)).toBeNull();
  });
  it('группы рейтинга', () => {
    expect([400, 1393, 1400, 3000].map(ratingGroup)).toEqual([0, 1200, 1400, 2500]);
  });
  it('кэширует ответ, передаёт токен', async () => {
    const fetchMock = vi.fn(async () => Response.json(response));
    vi.stubGlobal('fetch', fetchMock);
    const explorer = new LichessExplorer('секрет');
    await explorer.stats(START, 1400, legal);
    expect((await explorer.stats(START, 1450, legal))?.total).toBe(1000);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]).toMatchObject([
      expect.stringContaining('ratings=1400'),
      { headers: { Authorization: 'Bearer секрет' } },
    ]);
  });
  it('после 429 делает паузу, при отказе токена отключается с пояснением', async () => {
    const other = (n: number) => START.replace('w KQkq', `w ${'KQkq'.slice(0, n)}`);
    const limited = vi.fn(async () => new Response(null, { status: 429 }));
    vi.stubGlobal('fetch', limited);
    const first = new LichessExplorer('t');
    expect(await first.stats(other(1), 1400, legal)).toBeNull();
    expect(await first.stats(other(2), 1400, legal)).toBeNull();
    expect(limited).toHaveBeenCalledTimes(1);
    expect(first.problem).toBeNull();

    vi.stubGlobal('fetch', vi.fn(async () => new Response(null, { status: 401 })));
    const second = new LichessExplorer('плохой');
    await second.stats(other(3), 1400, legal);
    expect(second.problem).toContain('токен');
  });
});

describe('Pro-разбор', () => {
  // Дурацкий мат: движок подставной, люди чаще всего играют зевок g2g4.
  const game = gameFromPgn('[WhiteElo "1200"]\n[BlackElo "1300"]\n\n1. f3 e5 2. g4 Qh4# 0-1');
  const signal = new AbortController().signal;
  const engine: PositionEngine = {
    analyse: async ({ movesUci, searchMoves }) => {
      const line = (multipv: number, cp: number | null, mate: number | null, move: string) => ({
        depth: 1, multipv, cp, mate, pv: [move],
      });
      if (searchMoves) return searchMoves.map((move, i) => line(i + 1, null, -1, move));
      return [
        [line(1, 30, null, 'e2e4'), line(2, 28, null, 'd2d4'), line(3, 25, null, 'g1f3')],
        [line(1, 60, null, 'e7e5'), line(2, 55, null, 'd7d5'), line(3, 50, null, 'g8f6')],
        [line(1, -70, null, 'b1c3'), line(2, -75, null, 'd2d3'), line(3, -80, null, 'e2e3')],
        [line(1, null, 1, 'd8h4'), line(2, 90, null, 'd7d5'), line(3, 80, null, 'b8c6')],
      ][movesUci.length]!;
    },
  };
  const human: HumanModel = {
    predict: async (queries: HumanQuery[]) =>
      queries.map(({ legalMoves }) => {
        const favourite = legalMoves.some((move) => move.uci === 'g2g4') ? 'g2g4' : legalMoves[0]?.uci;
        const rest = 0.3 / Math.max(1, legalMoves.length - 1);
        return legalMoves
          .map((move) => ({
            ...move,
            probability: move.uci === favourite ? 0.7 : rest,
            source: 'maia' as const,
          }))
          .sort((a, b) => b.probability - a.probability);
      }),
  };
  const opening = { bookPlies: 1, eco: null, nameRu: null };
  const run = async (model: HumanModel | null) => {
    const base = await analyzeGame(game, [engine], { profile: 'fast', signal });
    return analyzePro(game, base, [engine], {
      profile: 'fast', signal, opening, human: model, explorer: null,
    });
  };

  it('считает «нашли бы», остроту и рейтинг* для каждого хода', async () => {
    const { moves, ratings } = await run(human);
    expect(moves.every((move) => move.pro !== null)).toBe(true);
    const g4 = moves[2]!;
    expect(g4.badge).toBe('blunder');
    expect(g4.pro!.humanFindPct).toBeCloseTo(70);
    expect(g4.pro!.amateurTopMoves).toHaveLength(3);
    // 70% любителей зевают: острота не меньше 55 · 0,7.
    expect(g4.pro!.sharpness).toBeGreaterThanOrEqual(38);
    expect(g4.pro!.moveRatingDelta).toBeLessThan(0);
    expect(moves[0]!.badge).toBe('book');
    expect(ratings.white!).toBeLessThan(ratings.black!);
  });

  it('без Maia разбор остаётся рабочим', async () => {
    const { moves, ratings } = await run(null);
    expect(moves.every((move) => move.pro === null)).toBe(true);
    expect(moves[2]!.badge).toBe('blunder');
    expect(ratings).toEqual({ white: null, black: null });
  });
});

describe('подписи Pro-карточки', () => {
  it('редкий ход не превращается в 0%', () => {
    expect([0, 0.4, 3.2, 41.6].map(formatPercent)).toEqual(['0%', '<1%', '3%', '42%']);
  });
  it('уровни остроты из ТЗ', () => {
    expect([25, 26, 55, 56].map((value) => sharpnessLevel(value).labelRu)).toEqual([
      'спокойная', 'напряжённая', 'напряжённая', 'критически острая',
    ]);
  });
});
