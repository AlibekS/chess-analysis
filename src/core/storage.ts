import { openDB, type DBSchema, type IDBPDatabase } from 'idb';

interface CoachDb extends DBSchema {
  /** Кэш бинарников движка и моделей. Ключ: SHA-256 содержимого. */
  binaries: { key: string; value: ArrayBuffer };
  /** Ответы Lichess Explorer. Ключ: позиция и группа рейтинга. */
  explorer: { key: string; value: CachedExplorer };
  /** Портреты тренеров, найденные на Chess.com. */
  coaches: { key: string; value: StoredCoach };
}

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
  dbPromise ??= openDB<CoachDb>('chess-pro-coach', 3, {
    upgrade(database, oldVersion) {
      if (oldVersion < 1) database.createObjectStore('binaries');
      if (oldVersion < 2) database.createObjectStore('explorer');
      if (oldVersion < 3) database.createObjectStore('coaches', { keyPath: 'id' });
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
