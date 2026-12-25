/** Доступ к API Tampermonkey с запасными вариантами для обычной веб-страницы. */

interface GmResponse {
  status: number;
  response: unknown;
}

interface GmRequest {
  method: 'GET' | 'POST';
  url: string;
  headers?: Record<string, string>;
  data?: string;
  responseType: 'arraybuffer' | 'json';
  timeout: number;
  onload: (response: GmResponse) => void;
  onerror: () => void;
  ontimeout: () => void;
  onprogress?: (event: { loaded: number }) => void;
}

declare const GM_xmlhttpRequest: ((request: GmRequest) => unknown) | undefined;
declare const GM_getValue: (<T>(key: string, fallback: T) => T) | undefined;
declare const GM_setValue: ((key: string, value: unknown) => void) | undefined;
declare const unsafeWindow: (Window & typeof globalThis) | undefined;

const DOWNLOAD_TIMEOUT_MS = 120_000;

export async function downloadBinary(
  url: string,
  onProgress?: (loadedBytes: number) => void,
): Promise<ArrayBuffer> {
  if (typeof GM_xmlhttpRequest === 'undefined') {
    const response = await fetch(url, { signal: AbortSignal.timeout(DOWNLOAD_TIMEOUT_MS) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.arrayBuffer();
  }
  const request = GM_xmlhttpRequest;
  return new Promise((resolve, reject) => {
    request({
      method: 'GET',
      url,
      responseType: 'arraybuffer',
      timeout: DOWNLOAD_TIMEOUT_MS,
      onload: ({ status, response }) => {
        if (status === 200 && response) resolve(response as ArrayBuffer);
        else reject(new Error(`HTTP ${status}`));
      },
      onerror: () => reject(new Error('сеть недоступна')),
      ontimeout: () => reject(new Error('истекло время ожидания')),
      onprogress: (event) => onProgress?.(event.loaded),
    });
  });
}

export interface JsonResponse {
  status: number;
  data: unknown;
}

export interface JsonRequest {
  headers?: Record<string, string>;
  /** Тело запроса; если задано, отправляется POST. */
  body?: unknown;
  timeoutMs?: number;
}

/** Запрос JSON. Код ответа возвращается как есть; исключение только при сбое сети. */
export async function requestJson(url: string, options: JsonRequest = {}): Promise<JsonResponse> {
  const { body, timeoutMs = 10_000 } = options;
  const method = body === undefined ? 'GET' : 'POST';
  const headers = {
    ...options.headers,
    ...(body !== undefined && { 'Content-Type': 'application/json' }),
  };
  const data = body === undefined ? undefined : JSON.stringify(body);
  if (typeof GM_xmlhttpRequest === 'undefined') {
    const response = await fetch(url, {
      method,
      headers,
      signal: AbortSignal.timeout(timeoutMs),
      ...(data !== undefined && { body: data }),
    });
    return { status: response.status, data: await response.json().catch(() => null) };
  }
  const request = GM_xmlhttpRequest;
  return new Promise((resolve, reject) => {
    request({
      method,
      url,
      headers,
      ...(data !== undefined && { data }),
      responseType: 'json',
      timeout: timeoutMs,
      onload: ({ status, response }) => resolve({ status, data: response }),
      onerror: () => reject(new Error('сеть недоступна')),
      ontimeout: () => reject(new Error('истекло время ожидания')),
    });
  });
}

/** Есть ли общее хранилище Tampermonkey: оно одно для Chess.com и сайта разбора. */
export const hasSharedStorage = () =>
  typeof GM_getValue !== 'undefined' && typeof GM_setValue !== 'undefined';

export function readSetting<T>(key: string, fallback: T): T {
  if (typeof GM_getValue !== 'undefined') return GM_getValue(key, fallback);
  try {
    const raw = localStorage.getItem(`cpc:${key}`);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

export function writeSetting(key: string, value: unknown): void {
  if (typeof GM_setValue !== 'undefined') {
    GM_setValue(key, value);
    return;
  }
  try {
    localStorage.setItem(`cpc:${key}`, JSON.stringify(value));
  } catch {
    // Хранилище недоступно: настройка живёт до перезагрузки страницы.
  }
}

/** Настоящее окно страницы (а не песочница Tampermonkey). */
export function pageWindow(): Window & typeof globalThis {
  return typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
}
