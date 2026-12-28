import { Chess } from 'chess.js';
import { Board } from './board';
import { toEngineLine } from './gameAnalyzer';
import { MaiaEngine } from './maiaWorker';
import { loadEngineFiles, StockfishEngine } from './stockfishWorker';
import type { EngineLine, HumanPrediction } from './types';

/** Глубокий разбор одной позиции (FEN) для сайта. */

export const POSITION_DEPTH = 22;
const MOVETIME_MS = 30_000;

/** Проверяет FEN и возвращает его в нормальном виде; ошибка на русском. */
export function normalizeFen(text: string): string {
  const parts = text.trim().split(/\s+/);
  const fen = [parts[0], parts[1] ?? 'w', parts[2] ?? '-', parts[3] ?? '-', parts[4] ?? '0', parts[5] ?? '1'].join(' ');
  let chess: Chess;
  try {
    chess = new Chess(fen);
  } catch {
    throw new Error('Не удалось прочитать FEN: проверьте расстановку и очередь хода.');
  }
  // Stockfish падает на позициях, которых не бывает: ход соперника, а его король под нашим боем.
  const waiting = chess.turn() === 'w' ? 'b' : 'w';
  if (Board.fromFen(chess.fen()).inCheck(waiting)) {
    throw new Error(
      `Такой позиции не бывает: ${waiting === 'w' ? 'белый' : 'чёрный'} король под шахом, а ходит другая сторона.`,
    );
  }
  if (chess.isGameOver()) throw new Error('Партия в этой позиции уже закончена: разбирать нечего.');
  return chess.fen();
}

export const looksLikeFen = (text: string) => /^\s*(?:[pnbrqkPNBRQK1-8]+\/){7}[pnbrqkPNBRQK1-8]+(?:\s|$)/.test(text);

async function createEngine(): Promise<StockfishEngine> {
  if (globalThis.crossOriginIsolated) {
    try {
      const threads = Math.max(1, Math.min(16, (navigator.hardwareConcurrency || 2) - 1));
      return await StockfishEngine.createThreaded(threads);
    } catch {
      // Многопоточная сборка не запустилась: однопоточной хватит, просто дольше.
    }
  }
  return StockfishEngine.create(await loadEngineFiles());
}

/** Линии движка. От рейтинга любителей не зависят. */
export async function searchPosition(fen: string, signal: AbortSignal): Promise<EngineLine[]> {
  const engine = await createEngine();
  try {
    const raw = await engine.analyse({
      initialFen: fen,
      movesUci: [],
      depth: POSITION_DEPTH,
      movetimeMs: MOVETIME_MS,
      signal,
    });
    return raw.map((line) => toEngineLine(line, fen));
  } finally {
    engine.dispose();
  }
}

export async function predictPosition(
  maia: MaiaEngine,
  fen: string,
  elo: number,
  signal: AbortSignal,
): Promise<HumanPrediction[]> {
  const legalMoves = new Chess(fen).moves({ verbose: true }).map(({ lan, san }) => ({ uci: lan, san }));
  const [human] = await maia.predict([{ fens: [fen], legalMoves, selfElo: elo, oppoElo: elo }], signal);
  return human!;
}
