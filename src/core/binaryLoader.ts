import { downloadBinary } from './gm';
import { getBinary, putBinary } from './storage';

export interface RemoteBinary {
  name: string;
  size: number;
  sha256: string;
  urls: string[];
}

async function sha256Hex(data: ArrayBuffer): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

/**
 * Берёт файл из IndexedDB, а при первом запуске скачивает его и кладёт в кэш.
 * Содержимое сверяется по SHA-256: подменённый или обрезанный файл не будет исполнен.
 */
export async function loadBinary(
  file: RemoteBinary,
  onProgress?: (fraction: number) => void,
): Promise<ArrayBuffer> {
  // Недоступный IndexedDB (приватный режим, квота) не мешает работе: просто нет кэша.
  const cached = await getBinary(file.sha256).catch(() => undefined);
  if (cached) return cached;

  const failures: string[] = [];
  for (const url of file.urls) {
    try {
      const data = await downloadBinary(url, (loaded) =>
        onProgress?.(Math.min(1, loaded / file.size)),
      );
      if ((await sha256Hex(data)) !== file.sha256) throw new Error('контрольная сумма не совпала');
      await putBinary(file.sha256, data).catch(() => undefined);
      return data;
    } catch (error) {
      failures.push(`${new URL(url).hostname}: ${(error as Error).message}`);
    }
  }
  throw new Error(`Не удалось загрузить ${file.name} (${failures.join('; ')}).`);
}
