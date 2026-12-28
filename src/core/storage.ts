import { openDB, type DBSchema, type IDBPDatabase } from 'idb';
import type { Find, StoredReview } from './library';

interface CoachDb extends DBSchema {
  /** Кэш бинарников движка и моделей. Ключ: SHA-256 содержимого. */
  binaries: { key: string; value: ArrayBuffer };
  /** Ответы Lichess Explorer. Ключ: позиция и группа рейтинга. */
  explorer: { key: string; value: CachedExplorer };
  /** Портреты тренеров, найденные на Chess.com. */
  coaches: { key: string; value: StoredCoach };
  /** История разборов. */
  reviews: { key: string; value: StoredReview; indexes: { savedAt: number } };
  /** Коллекция блестящих и триллиантовых ходов. */
  finds: { key: string; value: Find; indexes: { gameId: string } };
}

/** Сколько разборов хранится; самые старые вытесняются. */
export const HISTORY_LIMIT = 200;

export interface StoredCoach {
  id: string;
  nameRu: string;
  avatarDataUrl: string;
  /** Откуда взят портрет: по смене адреса видно, что картинку обновили. */
  url: string;
}

export interface CachedExplorer {
  savedAt: number;
  data: unknown;
}

let dbPromise: Promise<IDBPDatabase<CoachDb>> | null = null;

function db(): Promise<IDBPDatabase<CoachDb>> {
  dbPromise ??= openDB<CoachDb>('chess-pro-coach', 4, {
    upgrade(database, oldVersion) {
      if (oldVersion < 1) database.createObjectStore('binaries');
      if (oldVersion < 2) database.createObjectStore('explorer');
      if (oldVersion < 3) database.createObjectStore('coaches', { keyPath: 'id' });
      if (oldVersion < 4) {
        database.createObjectStore('reviews', { keyPath: 'id' }).createIndex('savedAt', 'savedAt');
        database.createObjectStore('finds', { keyPath: 'id' }).createIndex('gameId', 'gameId');
      }
    },
    // Вкладка со старой версией не должна мешать обновлению базы в новой.
    blocking(_current, _blocked, event) {
      (event.target as IDBDatabase).close();
      dbPromise = null;
    },
    terminated() {
      dbPromise = null;
    },
  }).catch((error: unknown) => {
    dbPromise = null;
    throw error;
  });
  return dbPromise;
}

export async function getBinary(sha256: string): Promise<ArrayBuffer | undefined> {
  return (await db()).get('binaries', sha256);
}

export async function putBinary(sha256: string, data: ArrayBuffer): Promise<void> {
  await (await db()).put('binaries', data, sha256);
}

export async function getExplorer(key: string): Promise<CachedExplorer | undefined> {
  return (await db()).get('explorer', key);
}

export async function putExplorer(key: string, value: CachedExplorer): Promise<void> {
  await (await db()).put('explorer', value, key);
}

export async function getCoaches(): Promise<StoredCoach[]> {
  return (await db()).getAll('coaches');
}

export async function putCoach(coach: StoredCoach): Promise<void> {
  await (await db()).put('coaches', coach);
}

export async function getReview(id: string): Promise<StoredReview | undefined> {
  return (await db()).get('reviews', id);
}

/** Все разборы, новые первыми. */
export async function getReviews(): Promise<StoredReview[]> {
  return (await (await db()).getAllFromIndex('reviews', 'savedAt')).reverse();
}

export async function putReviews(reviews: StoredReview[]): Promise<void> {
  const transaction = (await db()).transaction('reviews', 'readwrite');
  for (const review of reviews) void transaction.store.put(review);
  let extra = (await transaction.store.count()) - HISTORY_LIMIT;
  let cursor = extra > 0 ? await transaction.store.index('savedAt').openCursor() : null;
  while (cursor && extra > 0) {
    await cursor.delete();
    extra -= 1;
    cursor = await cursor.continue();
  }
  await transaction.done;
}

export async function getFinds(): Promise<Find[]> {
  return (await db()).getAll('finds');
}

export async function putFinds(finds: Find[]): Promise<void> {
  const transaction = (await db()).transaction('finds', 'readwrite');
  for (const find of finds) void transaction.store.put(find);
  await transaction.done;
}

/** Заменяет находки одной партии: повторный разбор мог изменить категории ходов. */
export async function replaceGameFinds(gameId: string, finds: Find[]): Promise<void> {
  const transaction = (await db()).transaction('finds', 'readwrite');
  for (const key of await transaction.store.index('gameId').getAllKeys(gameId)) {
    void transaction.store.delete(key);
  }
  for (const find of finds) void transaction.store.put(find);
  await transaction.done;
}

export async function deleteFinds(ids: string[]): Promise<void> {
  const transaction = (await db()).transaction('finds', 'readwrite');
  for (const id of ids) void transaction.store.delete(id);
  await transaction.done;
}
