import { Chess } from 'chess.js';
import { assertAnalysisAllowed } from '../adapters/fairPlayGuard';
import { classifyMove, gameAccuracy, moveAccuracy, winLoss, winPctFromScore } from './metrics';
import type { SearchRequest } from './stockfishWorker';
import type {
  DepthProfile,
  EngineLine,
  EngineMoveAnalysis,
  GameMove,
  GameRecord,
  BySide,
} from './types';
import type { UciLine } from './uci';

export interface ProfileSettings {
  labelRu: string;
  depth: number;
  /** Предохранитель от «зависания» на одной тяжёлой позиции. */
  movetimeMs: number;
}

export const PROFILES: Record<DepthProfile, ProfileSettings> = {
  fast: { labelRu: 'Быстро', depth: 14, movetimeMs: 2_000 },
  standard: { labelRu: 'Стандарт', depth: 18, movetimeMs: 6_000 },
  deep: { labelRu: 'Глубоко', depth: 22, movetimeMs: 30_000 },
};

/** Соседние позиции отдаются одному движку: так работает его хеш-таблица. */
const BLOCK_SIZE = 4;

/** Расхождение Win% соседних позиций, при котором первая из них пересчитывается глубже. */
const CONTRADICTION_PCT = 10;
const RECHECK_EXTRA_DEPTH = 4;

export interface PositionEngine {
  analyse(request: SearchRequest): Promise<UciLine[]>;
}

export interface GameAnalysis {
  moves: EngineMoveAnalysis[];
  accuracy: BySide;
  /** Линии движка в каждой позиции партии (на одну больше, чем ходов). */
  positions: UciLine[][];
}

export interface AnalyzeOptions {
  profile: DepthProfile;
  signal: AbortSignal;
  /** Ходы, для которых уже посчитаны обе соседние позиции (остальные null). */
  onProgress?: (done: number, total: number, moves: (EngineMoveAnalysis | null)[]) => void;
}

/** Оценка завершённой позиции без движка; null, если играть ещё можно. */
function terminalLine(chess: Chess, isLast: boolean): UciLine | null {
  const line = { depth: 0, multipv: 1, pv: [] };
  if (chess.isCheckmate()) return { ...line, cp: null, mate: 0 };
  const draw = chess.isStalemate() || (isLast && chess.isDraw());
  return draw ? { ...line, cp: 0, mate: null } : null;
}

function pvToSan(fen: string, pv: string[]): string[] {
  const chess = new Chess(fen);
  const san: string[] = [];
  for (const uci of pv) {
    try {
      const promotion = uci[4];
      san.push(chess.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion }).san);
    } catch {
      break;
    }
  }
  return san;
}

export function toEngineLine(raw: UciLine, fen: string): EngineLine {
  const pvSan = pvToSan(fen, raw.pv);
  return {
    multipv: raw.multipv,
    scoreCp: raw.cp,
    mateIn: raw.mate,
    winPct: winPctFromScore(raw),
    pvUci: raw.pv.slice(0, pvSan.length),
    pvSan,
  };
}

/** Та же оценка глазами соперника (того, кто сделал ход в эту позицию). */
function fromOpponentSide(line: EngineLine): EngineLine {
  return {
    ...line,
    scoreCp: line.scoreCp === null ? null : 0 - line.scoreCp,
    mateIn: line.mateIn === null ? null : 0 - line.mateIn,
    winPct: 100 - line.winPct,
  };
}

function buildMove(move: GameMove, before: UciLine[], after: UciLine[]): EngineMoveAnalysis {
  const linesBefore = before.map((line) => toEngineLine(line, move.fenBefore));
  const evalAfter = fromOpponentSide(toEngineLine(after[0]!, move.fenAfter));
  const best = linesBefore[0]!;
  const isBest = best.pvUci[0] === move.uci;
  // Две соседние позиции считаются независимо, поэтому для первой линии разница оценок
  // является шумом поиска, а не потерей игрока.
  const deltaW = isBest ? 0 : winLoss(best.winPct, evalAfter.winPct);
  const badge = classifyMove(deltaW, isBest);
  return {
    ply: move.ply,
    color: move.color,
    fenBefore: move.fenBefore,
    fenAfter: move.fenAfter,
    playedUci: move.uci,
    playedSan: move.san,
    bestUci: best.pvUci[0]!,
    bestSan: best.pvSan[0]!,
    linesBefore,
    evalAfter,
    winLossPct: deltaW,
    accuracy: moveAccuracy(deltaW),
    badge,
    isKeyMoment: badge === 'mistake' || badge === 'blunder',
  };
}

/**
 * Следующая позиция опровергла оценку предыдущей: «лучший» ход движка резко ухудшил игру
 * либо сыгранный ход оказался заметно сильнее найденного. Так бывает на малой глубине,
 * когда Stockfish Lite не видит жертву, а ходом позже находит форсированный мат.
 */
function contradicts(move: GameMove, before: UciLine[], after: UciLine[]): boolean {
  const best = before[0]!;
  const change = 100 - winPctFromScore(after[0]!) - winPctFromScore(best);
  const isBest = best.pv[0] === move.uci;
  return change > CONTRADICTION_PCT || (isBest && change < -CONTRADICTION_PCT);
}

/** Раздаёт задания свободным движкам. */
export async function runPool<T>(
  engines: PositionEngine[],
  items: T[],
  task: (engine: PositionEngine, item: T) => Promise<void>,
): Promise<void> {
  let next = 0;
  await Promise.all(
    engines.map(async (engine) => {
      while (next < items.length) await task(engine, items[next++]!);
    }),
  );
}

export async function analyzeGame(
  game: GameRecord,
  engines: PositionEngine[],
  { profile, signal, onProgress }: AnalyzeOptions,
): Promise<GameAnalysis> {
  assertAnalysisAllowed();
  const { depth, movetimeMs } = PROFILES[profile];
  const movesUci = game.moves.map((move) => move.uci);
  const total = movesUci.length + 1;
  const positions: (UciLine[] | null)[] = Array.from({ length: total }, () => null);

  const replay = new Chess(game.initialFen);
  for (let i = 0; i < total; i += 1) {
    if (i > 0) replay.move(game.moves[i - 1]!.san);
    const ending = terminalLine(replay, i === total - 1);
    if (ending) positions[i] = [ending];
  }

  const terminal = new Set(positions.flatMap((lines, i) => (lines ? [i] : [])));

  const moves: (EngineMoveAnalysis | null)[] = game.moves.map(() => null);
  let done = terminal.size;
  let work = total;
  const search = (engine: PositionEngine, i: number, extraDepth = 0) =>
    engine.analyse({
      initialFen: game.initialFen,
      movesUci: movesUci.slice(0, i),
      depth: depth + extraDepth,
      movetimeMs: movetimeMs * (extraDepth > 0 ? 2 : 1),
      signal,
    });
  const rebuildAround = (i: number) => {
    for (const index of [i - 1, i]) {
      const before = positions[index];
      const after = positions[index + 1];
      const move = game.moves[index];
      if (move && before && after) moves[index] = buildMove(move, before, after);
    }
  };
  // Единица прибавлена на перепроверку: 100% появляется, только когда закончено всё.
  const report = () => onProgress?.(done, work + 1, [...moves]);

  const blocks: number[][] = [];
  for (let i = 0; i < total; i += 1) {
    if (terminal.has(i)) continue;
    const block = blocks.at(-1);
    if (block && block.length < BLOCK_SIZE) block.push(i);
    else blocks.push([i]);
  }
  await runPool(engines, blocks, async (engine, block) => {
    for (const i of block) {
      positions[i] = await search(engine, i);
      done += 1;
      rebuildAround(i);
      report();
    }
  });

  // Перепроверка противоречий. Каждая позиция считается глубже не больше одного раза.
  const deepened = new Set<number>();
  for (;;) {
    const queue = new Set<number>();
    for (let i = game.moves.length - 1; i >= 0; i -= 1) {
      if (!contradicts(game.moves[i]!, positions[i]!, positions[i + 1]!)) continue;
      // Уточнённая следующая позиция может снять противоречие сама.
      if (queue.has(i + 1)) continue;
      if (!deepened.has(i)) queue.add(i);
      // Позиция до хода уже перепроверена: значит, ошиблась оценка после него.
      else if (!deepened.has(i + 1) && !terminal.has(i + 1)) queue.add(i + 1);
    }
    if (queue.size === 0) break;
    work += queue.size;
    report();
    await runPool(engines, [...queue], async (engine, i) => {
      positions[i] = await search(engine, i, RECHECK_EXTRA_DEPTH);
      deepened.add(i);
      done += 1;
      rebuildAround(i);
      report();
    });
  }
  onProgress?.(work, work, [...moves]);

  const result = moves as EngineMoveAnalysis[];
  const whiteWin = positions.map((lines, i) => {
    const color = i < game.moves.length ? game.moves[i]!.color : opposite(game.moves.at(-1)!.color);
    const win = winPctFromScore(lines![0]!);
    return color === 'w' ? win : 100 - win;
  });
  return {
    moves: result,
    accuracy: gameAccuracy(whiteWin, result),
    positions: positions as UciLine[][],
  };
}

const opposite = (color: 'w' | 'b') => (color === 'w' ? 'b' : 'w');
