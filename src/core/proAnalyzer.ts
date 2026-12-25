import { Chess } from 'chess.js';
import { isTrueSacrifice } from './exchange';
import { PROFILES, type GameAnalysis, type PositionEngine } from './gameAnalyzer';
import { mergePredictions, MIN_GAMES, type LichessExplorer } from './lichessExplorer';
import type { HumanQuery } from './maiaWorker';
import {
  classifyFull,
  gameElo,
  HUMAN_BLUNDER_LOSS,
  lineGap,
  moveAccuracy,
  moveRatingDelta,
  sharpness,
  winLoss,
  winPctFromScore,
} from './metrics';
import type { Opening } from './openingBook';
import type {
  AnalyzedMove,
  BySide,
  DepthProfile,
  EngineMoveAnalysis,
  GameRecord,
  HumanPrediction,
  MoveBadge,
} from './types';
import type { UciLine } from './uci';

/** Второй проход разбора: человеческие вероятности, острота, рейтинг* и полная шкала ходов. */

export interface HumanModel {
  predict(queries: HumanQuery[], signal: AbortSignal): Promise<HumanPrediction[][]>;
}

export interface ProOptions {
  profile: DepthProfile;
  signal: AbortSignal;
  opening: Opening;
  /** null: модель недоступна, остаются только категории, которым хватает Stockfish. */
  human: HumanModel | null;
  explorer: LichessExplorer | null;
  onProgress?: (fraction: number) => void;
}

export interface ProAnalysis {
  moves: AnalyzedMove[];
  /** Рейтинг* за партию. */
  ratings: BySide;
}

const DEFAULT_ELO = 1500;
/** Дальше этого полухода Explorer не спрашиваем: статистика почти всегда пуста. */
const EXPLORER_PLIES = 24;
/** Человеческие ходы реже этого почти не влияют на остроту, и проверять их дорого. */
const MIN_CHECKED_PROBABILITY = 0.04;
const MAX_CHECKED_MOVES = 3;
const CHECK_DEPTH_REDUCTION = 4;

const KEY_BADGES: ReadonlySet<MoveBadge> = new Set([
  'trilliant',
  'brilliant',
  'great',
  'tricky',
  'mistake',
  'blunder',
]);

/** Позиция глазами ходящего: что сыграют люди и сколько Win% это стоит. */
interface HumanView {
  predictions: HumanPrediction[];
  losses: Map<string, number>;
  /** Нижняя граница потери для ходов, которые движок не проверял отдельно. */
  unknownLoss: number;
}

const lossOf = (view: HumanView, uci: string) => view.losses.get(uci) ?? view.unknownLoss;

function blunderProbability(view: HumanView): number {
  return view.predictions
    .filter((move) => lossOf(view, move.uci) > HUMAN_BLUNDER_LOSS)
    .reduce((sum, move) => sum + move.probability, 0);
}

function expectedHumanAccuracy(view: HumanView): number {
  return view.predictions.reduce(
    (sum, move) => sum + move.probability * moveAccuracy(lossOf(view, move.uci)),
    0,
  );
}

async function runPool<T>(engines: PositionEngine[], items: T[], task: (engine: PositionEngine, item: T) => Promise<void>) {
  let next = 0;
  await Promise.all(
    engines.map(async (engine) => {
      while (next < items.length) await task(engine, items[next++]!);
    }),
  );
}

export function playerElo(game: GameRecord, color: 'w' | 'b'): number {
  const [own, opponent] = color === 'w' ? [game.white, game.black] : [game.black, game.white];
  return own.rating ?? opponent.rating ?? DEFAULT_ELO;
}

export async function analyzePro(
  game: GameRecord,
  base: GameAnalysis,
  engines: PositionEngine[],
  options: ProOptions,
): Promise<ProAnalysis> {
  const { signal, human, explorer, onProgress } = options;
  const profile = PROFILES[options.profile];
  const fens = [game.initialFen, ...game.moves.map((move) => move.fenAfter)];
  const movesUci = game.moves.map((move) => move.uci);
  const elo = { w: playerElo(game, 'w'), b: playerElo(game, 'b') };

  const query = (history: string[]): HumanQuery => {
    const chess = new Chess(history.at(-1)!);
    const turn = chess.turn();
    return {
      fens: history,
      legalMoves: chess.moves({ verbose: true }).map(({ lan, san }) => ({ uci: lan, san })),
      selfElo: elo[turn],
      oppoElo: elo[turn === 'w' ? 'b' : 'w'],
    };
  };

  /** Известные потери из MultiPV и дополнительная проверка популярных ходов вне трёх линий. */
  const assess = async (
    engine: PositionEngine,
    path: string[],
    lines: UciLine[],
    predictions: HumanPrediction[],
  ): Promise<HumanView> => {
    const best = winPctFromScore(lines[0]!);
    const losses = new Map<string, number>();
    for (const line of lines) {
      if (line.pv[0]) losses.set(line.pv[0], winLoss(best, winPctFromScore(line)));
    }
    const unknownLoss = Math.max(0, ...losses.values());
    const view = { predictions, losses, unknownLoss };
    // Третья линия уже проигрывает: остальные ходы не лучше, проверять их незачем.
    if (unknownLoss > HUMAN_BLUNDER_LOSS) return view;
    const searchMoves = predictions
      .filter((move) => move.probability >= MIN_CHECKED_PROBABILITY && !losses.has(move.uci))
      .slice(0, MAX_CHECKED_MOVES)
      .map((move) => move.uci);
    if (searchMoves.length === 0) return view;
    const checked = await engine.analyse({
      initialFen: game.initialFen,
      movesUci: path,
      depth: profile.depth - CHECK_DEPTH_REDUCTION,
      movetimeMs: profile.movetimeMs,
      signal,
      searchMoves,
    });
    for (const line of checked) {
      losses.set(line.pv[0]!, Math.max(unknownLoss, winLoss(best, winPctFromScore(line))));
    }
    return view;
  };

  const views: (HumanView | null)[] = fens.map(() => null);
  const trickGains = new Map<number, number>();

  if (human) {
    const queries = fens.map((_, i) => query(fens.slice(0, i + 1)));
    let predictions = await human.predict(queries, signal);
    onProgress?.(0.4);
    if (explorer) {
      predictions = await addExplorer(explorer, queries, predictions, signal);
    }

    let assessed = 0;
    await runPool(engines, [...fens.keys()], async (engine, i) => {
      if (predictions[i]!.length > 0) {
        const view = await assess(engine, movesUci.slice(0, i), base.positions[i]!, predictions[i]!);
        const played = base.moves[i];
        if (played) view.losses.set(played.playedUci, played.winLossPct);
        views[i] = view;
      }
      assessed += 1;
      onProgress?.(0.4 + (0.4 * assessed) / fens.length);
    });

    // Авантюрный ход: насколько труднее стало сопернику по сравнению с первой линией.
    const candidates = base.moves.filter(
      (move) => move.winLossPct >= 3 && move.winLossPct <= 10 && views[move.ply],
    );
    const alternatives = candidates.map((move) => {
      const chess = new Chess(move.fenBefore);
      chess.move(move.bestSan);
      return { move, query: query([...fens.slice(0, move.ply), chess.fen()]) };
    });
    const replies = await human.predict(
      alternatives.map((item) => item.query),
      signal,
    );
    await runPool(engines, [...alternatives.keys()], async (engine, i) => {
      const { move } = alternatives[i]!;
      const actual = blunderProbability(views[move.ply]!);
      // Выигрыш не может быть больше самой вероятности ошибки: лишний поиск не нужен.
      if (actual < 0.15 || replies[i]!.length === 0) return;
      const path = [...movesUci.slice(0, move.ply - 1), move.bestUci];
      const lines = await engine.analyse({
        initialFen: game.initialFen,
        movesUci: path,
        depth: profile.depth,
        movetimeMs: profile.movetimeMs,
        signal,
      });
      const view = await assess(engine, path, lines, replies[i]!);
      trickGains.set(move.ply, actual - blunderProbability(view));
    });
  }

  const moves = base.moves.map((move, i) =>
    finishMove(move, {
      view: views[i] ?? null,
      previous: base.moves[i - 1] ?? null,
      inBook: move.ply <= options.opening.bookPlies,
      trickGain: trickGains.get(move.ply) ?? null,
    }),
  );
  const rating = (color: 'w' | 'b', accuracy: number | null) =>
    accuracy === null || !human
      ? null
      : gameElo(elo[color], accuracy, moves.filter((move) => move.color === color).length);
  onProgress?.(1);
  return {
    moves,
    ratings: { white: rating('w', base.accuracy.white), black: rating('b', base.accuracy.black) },
  };
}

async function addExplorer(
  explorer: LichessExplorer,
  queries: HumanQuery[],
  predictions: HumanPrediction[][],
  signal: AbortSignal,
): Promise<HumanPrediction[][]> {
  const result = [...predictions];
  // По одному запросу за раз: так просит Lichess.
  for (let i = 0; i < Math.min(EXPLORER_PLIES, queries.length); i += 1) {
    signal.throwIfAborted();
    const { fens, legalMoves, selfElo } = queries[i]!;
    const stats = await explorer.stats(
      fens.at(-1)!,
      selfElo,
      legalMoves.map((move) => move.uci),
    );
    if (!stats || stats.total < MIN_GAMES) break;
    result[i] = mergePredictions(predictions[i]!, stats);
  }
  return result;
}

interface MoveContext {
  view: HumanView | null;
  previous: EngineMoveAnalysis | null;
  inBook: boolean;
  trickGain: number | null;
}

function finishMove(
  move: EngineMoveAnalysis,
  { view, previous, inBook, trickGain }: MoveContext,
): AnalyzedMove {
  const [first, second] = move.linesBefore;
  const lines = { winBefore: first!.winPct, winSecond: second?.winPct ?? null };
  const played = view?.predictions.find((prediction) => prediction.uci === move.playedUci);
  const humanProbability = played?.probability ?? null;
  const badge = classifyFull({
    ...lines,
    deltaW: move.winLossPct,
    isEngineBest: move.playedUci === move.bestUci,
    winAfter: move.evalAfter.winPct,
    isSacrifice: move.winLossPct <= 3 && isTrueSacrifice(move),
    inBook,
    isRecapture:
      previous !== null &&
      previous.playedSan.includes('x') &&
      previous.playedUci.slice(2, 4) === move.playedUci.slice(2, 4),
    punishesError: previous?.badge === 'mistake' || previous?.badge === 'blunder',
    humanProbability,
    trickGain,
  });

  let pro: AnalyzedMove['pro'] = null;
  if (view && humanProbability !== null) {
    const position = sharpness(lineGap(lines), blunderProbability(view));
    pro = {
      humanFindPct: humanProbability * 100,
      amateurTopMoves: view.predictions.slice(0, 3),
      sharpness: position,
      moveRatingDelta: moveRatingDelta(move.accuracy, expectedHumanAccuracy(view), position),
    };
  }
  return { ...move, badge, isKeyMoment: KEY_BADGES.has(badge), pro };
}
