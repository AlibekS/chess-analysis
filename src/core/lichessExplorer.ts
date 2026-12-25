import { assertAnalysisAllowed } from '../adapters/fairPlayGuard';
import { requestJson } from './gm';
import { getExplorer, putExplorer } from './storage';
import type { HumanPrediction } from './types';

/**
 * Статистика любителей из Lichess Opening Explorer. С 2026 года сервис отвечает только
 * с личным токеном (без особых прав), поэтому источник необязателен.
 */
const ENDPOINT = 'https://explorer.lichess.org/lichess';
const CACHE_MS = 30 * 24 * 60 * 60 * 1000;
/** Lichess просит ждать минуту после ответа 429. */
const RATE_LIMIT_PAUSE_MS = 60_000;
const RATING_GROUPS = [0, 1000, 1200, 1400, 1600, 1800, 2000, 2200, 2500];

/** Меньше партий: статистика случайна, дальше по партии её тем более не будет. */
export const MIN_GAMES = 100;

export interface ExplorerStats {
  total: number;
  /** Доля партий для каждого хода (UCI). */
  share: Map<string, number>;
}

interface ExplorerResponse {
  white: number;
  draws: number;
  black: number;
  moves: { uci: string; white: number; draws: number; black: number }[];
}

export function ratingGroup(elo: number): number {
  return RATING_GROUPS.findLast((group) => group <= elo) ?? 0;
}

/** Explorer записывает рокировку как ход короля на ладью. */
const CASTLING: Record<string, string> = { e1h1: 'e1g1', e1a1: 'e1c1', e8h8: 'e8g8', e8a8: 'e8c8' };

export function parseExplorer(data: unknown, legalUci: string[]): ExplorerStats | null {
  const response = data as Partial<ExplorerResponse> | null;
  if (!response || !Array.isArray(response.moves)) return null;
  const games = (entry: Pick<ExplorerResponse, 'white' | 'draws' | 'black'>) =>
    entry.white + entry.draws + entry.black;
  const total = games(response as ExplorerResponse);
  const legal = new Set(legalUci);
  // Партии, закончившиеся в самой позиции, и редкие ходы за пределами списка в сумму не входят:
  // доли считаются от показанных ходов, чтобы вместе давать единицу.
  const listed = response.moves.reduce((sum, move) => sum + games(move), 0);
  const share = new Map<string, number>();
  for (const move of response.moves) {
    const castling = CASTLING[move.uci];
    const uci = !legal.has(move.uci) && castling ? castling : move.uci;
    if (listed > 0 && legal.has(uci)) share.set(uci, games(move) / listed);
  }
  return { total, share };
}

export class LichessExplorer {
  private pausedUntil = 0;
  /** Почему источник отключился до конца разбора (для показа пользователю). */
  problem: string | null = null;

  constructor(private readonly token: string) {}

  async stats(fen: string, elo: number, legalUci: string[]): Promise<ExplorerStats | null> {
    if (this.problem) return null;
    assertAnalysisAllowed();
    // Счётчики ходов не влияют на статистику, но плодили бы лишние записи кэша.
    const position = fen.split(' ').slice(0, 4).join(' ');
    const group = ratingGroup(elo);
    const key = `${group}|${position}`;
    const cached = await getExplorer(key).catch(() => undefined);
    if (cached && Date.now() - cached.savedAt < CACHE_MS) return parseExplorer(cached.data, legalUci);
    if (Date.now() < this.pausedUntil) return null;

    const query = new URLSearchParams({
      variant: 'standard',
      fen: `${position} 0 1`,
      speeds: 'blitz,rapid,classical',
      ratings: String(group),
      moves: '30',
      topGames: '0',
      recentGames: '0',
    });
    try {
      const { status, data } = await requestJson(`${ENDPOINT}?${query}`, {
        headers: { Authorization: `Bearer ${this.token}` },
      });
      if (status === 401 || status === 403) {
        this.problem = 'Lichess не принял токен: проверьте его в настройках.';
      } else if (status === 429) {
        this.pausedUntil = Date.now() + RATE_LIMIT_PAUSE_MS;
      }
      if (status !== 200) return null;
      const stats = parseExplorer(data, legalUci);
      if (stats) await putExplorer(key, { savedAt: Date.now(), data }).catch(() => undefined);
      return stats;
    } catch {
      // Сеть недоступна: разбор продолжается только на Maia.
      this.pausedUntil = Date.now() + RATE_LIMIT_PAUSE_MS;
      return null;
    }
  }
}

/** Чем больше партий в базе, тем сильнее реальная статистика поправляет прогноз Maia. */
export function mergePredictions(maia: HumanPrediction[], stats: ExplorerStats): HumanPrediction[] {
  if (stats.total < MIN_GAMES) return maia;
  const weight = stats.total / (stats.total + 300);
  return maia
    .map((move) => ({
      ...move,
      probability: (1 - weight) * move.probability + weight * (stats.share.get(move.uci) ?? 0),
      source: 'hybrid' as const,
    }))
    .sort((a, b) => b.probability - a.probability);
}
