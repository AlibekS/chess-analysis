import { hasSharedStorage, readSetting, writeSetting } from './gm';
import { gameIdOf, loadNicks, NO_NICKS, syncSharedFinds, type StoredReview } from './library';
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
  const { game, opening, accuracy, ratings, moves } = state;
  if (!hasSharedStorage() || state.status !== 'done' || !game || !opening || !accuracy || !ratings) return;
  const review: StoredReview = {
    id: gameIdOf(game),
    savedAt: Date.now(),
    profile: state.savedProfile ?? 'standard',
    game,
    opening,
    accuracy,
    ratings,
    moves: moves.filter((move) => move !== null),
  };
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
