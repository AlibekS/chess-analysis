import { hasSharedStorage, readSetting, writeSetting } from './gm';
import { gameIdOf, loadNicks, NO_NICKS, syncSharedFinds, trimReview, type StoredReview } from './library';
import type { SessionState } from './session';
import { putReviews } from './storage';

/**
 * Мост между Chess.com и сайтом разбора. Скрипт на сайте видит ту же базу IndexedDB, что и сама
 * страница, поэтому достаточно положить туда данные и сообщить о них событием.
 */
export const LIBRARY_EVENT = 'cpc:library';

const PENDING_KEY = 'pendingReview';

/** Готовый разбор уходит на сайт целиком: считать партию второй раз не придётся. */
export function shareReview(state: SessionState): void {
  const { game, opening, accuracy, ratings, profile } = state;
  const moves = state.moves.filter((move) => move !== null);
  if (!hasSharedStorage() || state.status !== 'done' || !game || !opening || !accuracy || !ratings) return;
  // Разбор без Maia в историю не попадает и здесь: на сайте он посчитается полностью.
  if (!moves.some((move) => move.pro)) return;
  const review = trimReview({
    id: gameIdOf(game),
    savedAt: Date.now(),
    profile,
    game,
    opening,
    accuracy,
    ratings,
    moves,
  });
  writeSetting(PENDING_KEY, review);
}

export async function connectSite(): Promise<void> {
  try {
    const pending = readSetting<StoredReview | null>(PENDING_KEY, null);
    if (pending) {
      await putReviews([pending]);
      writeSetting(PENDING_KEY, null);
    }
    await syncSharedFinds();
    // Настройки страницы лежат в localStorage: ник переносим, если на сайте его ещё нет.
    if (localStorage.getItem('cpc:nicks') === null) {
      const nicks = { ...NO_NICKS, ...loadNicks() };
      if (nicks.chesscom || nicks.lichess) localStorage.setItem('cpc:nicks', JSON.stringify(nicks));
    }
  } finally {
    document.dispatchEvent(new Event(LIBRARY_EVENT));
  }
}
