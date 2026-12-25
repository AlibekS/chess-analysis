import { normalizeResult } from '../core/game';
import type { GameResult } from '../core/types';
import type { GameRef } from './chesscomPage';

/** Внутренний JSON страницы партии Chess.com (тот же origin, без ключей и CORS). */
export interface ChessComGame {
  finished: boolean;
  headers: Record<string, string | number | null>;
  moveListTcn: string;
  clocksSec: number[] | null;
  isStandardChess: boolean;
}

interface CallbackResponse {
  game?: {
    isFinished?: boolean;
    pgnHeaders?: Record<string, string | number | null>;
    moveList?: string;
    moveTimestamps?: string;
    type?: string;
  };
}

export function parseCallback(data: unknown): ChessComGame | null {
  const game = (data as CallbackResponse | null)?.game;
  if (!game?.pgnHeaders || typeof game.moveList !== 'string') return null;
  const result: GameResult = normalizeResult(String(game.pgnHeaders.Result ?? ''));
  // Время в десятых долях секунды: «4» означает 0:00.4.
  const clocks = game.moveTimestamps?.split(',').map((value) => Number(value) / 10) ?? null;
  return {
    // При расхождении полей партия считается незавершённой.
    finished: game.isFinished === undefined ? result !== '*' : game.isFinished === true,
    headers: game.pgnHeaders,
    moveListTcn: game.moveList,
    clocksSec: clocks?.every(Number.isFinite) ? clocks : null,
    isStandardChess: game.type === undefined || game.type === 'chess',
  };
}

export async function fetchChessComGame(ref: GameRef): Promise<ChessComGame | null> {
  try {
    const response = await fetch(`/callback/${ref.type}/game/${ref.id}`, {
      credentials: 'same-origin',
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok ? parseCallback(await response.json()) : null;
  } catch {
    return null;
  }
}
