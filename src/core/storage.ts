import { openDB, type DBSchema, type IDBPDatabase } from 'idb';

interface CoachDb extends DBSchema {
  /** Кэш бинарников движка и моделей. Ключ: SHA-256 содержимого. */
  binaries: { key: string; value: ArrayBuffer };
}

let dbPromise: Promise<IDBPDatabase<CoachDb>> | null = null;

function db(): Promise<IDBPDatabase<CoachDb>> {
  dbPromise ??= openDB<CoachDb>('chess-pro-coach', 1, {
    upgrade(database) {
      database.createObjectStore('binaries');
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
