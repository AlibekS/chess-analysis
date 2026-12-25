import { Chess } from 'chess.js';
import { toEngineLine } from './gameAnalyzer';
import { MaiaEngine } from './maiaWorker';
import { loadEngineFiles, StockfishEngine } from './stockfishWorker';
import type { EngineLine, HumanPrediction } from './types';

/** Глубокий разбор одной позиции (FEN) для сайта. */

export const POSITION_DEPTH = 22;
const MOVETIME_MS = 30_000;

export interface PositionAnalysis {
  lines: EngineLine[];
  human: HumanPrediction[] | null;
}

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

export async function analyzePosition(
  fen: string,
  elo: number,
  signal: AbortSignal,
  onUpdate: (change: Partial<PositionAnalysis>) => void,
): Promise<void> {
  const search = async () => {
    const engine = await createEngine();
    try {
      const raw = await engine.analyse({
        initialFen: fen,
        movesUci: [],
        depth: POSITION_DEPTH,
        movetimeMs: MOVETIME_MS,
        signal,
      });
      onUpdate({ lines: raw.map((line) => toEngineLine(line, fen)) });
    } finally {
      engine.dispose();
    }
  };
  const predict = async () => {
    const own = new AbortController();
    const stop = () => own.abort();
    signal.addEventListener('abort', stop, { once: true });
    try {
      const maia = await MaiaEngine.create(own.signal);
      const legalMoves = new Chess(fen).moves({ verbose: true }).map(({ lan, san }) => ({ uci: lan, san }));
      const [human] = await maia.predict([{ fens: [fen], legalMoves, selfElo: elo, oppoElo: elo }], own.signal);
      onUpdate({ human: human! });
    } finally {
      own.abort();
    }
  };
  // Без Maia остаются линии движка.
  await Promise.all([search(), predict().catch(() => undefined)]);
}
