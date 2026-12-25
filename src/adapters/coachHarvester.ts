import { downloadBinary } from '../core/gm';
import { getCoaches, putCoach, type StoredCoach } from '../core/storage';

/**
 * Находит портреты тренеров Chess.com, пока пользователь ходит по сайту, и сохраняет их у себя.
 *
 * Работает только наблюдением: читает разметку и журнал загруженных ресурсов браузера.
 * Функции страницы (fetch, XMLHttpRequest) не подменяются: такое вмешательство могло бы
 * выглядеть подозрительно для защиты Chess.com.
 */

const NAMES_RU: Record<string, string> = {
  david: 'Дэвид', mae: 'Мэй', dante: 'Данте', nadia: 'Надя', danny: 'Дэнни', anna: 'Анна',
  levy: 'Леви', hikaru: 'Хикару', magnus: 'Магнус', vishy: 'Виши', ben: 'Бен', robert: 'Роберт',
};

const LATIN: [string, string][] = [
  ['shch', 'щ'], ['sch', 'ш'], ['sh', 'ш'], ['ch', 'ч'], ['zh', 'ж'], ['kh', 'х'], ['ph', 'ф'],
  ['th', 'т'], ['ck', 'к'], ['ya', 'я'], ['yu', 'ю'], ['ee', 'и'], ['oo', 'у'],
  ['a', 'а'], ['b', 'б'], ['c', 'к'], ['d', 'д'], ['e', 'е'], ['f', 'ф'], ['g', 'г'], ['h', 'х'],
  ['i', 'и'], ['j', 'дж'], ['k', 'к'], ['l', 'л'], ['m', 'м'], ['n', 'н'], ['o', 'о'], ['p', 'п'],
  ['q', 'к'], ['r', 'р'], ['s', 'с'], ['t', 'т'], ['u', 'у'], ['v', 'в'], ['w', 'в'], ['x', 'кс'],
  ['y', 'и'], ['z', 'з'],
];

/** Имя по-русски: из словаря или побуквенно, чтобы в интерфейсе не было латиницы. */
export function coachNameRu(name: string): string {
  const lower = name.toLowerCase();
  if (NAMES_RU[lower]) return NAMES_RU[lower];
  let rest = lower;
  let result = '';
  while (rest) {
    const pair = LATIN.find(([latin]) => rest.startsWith(latin));
    result += pair ? pair[1] : rest[0]!;
    rest = rest.slice(pair ? pair[0].length : 1);
  }
  return result.charAt(0).toUpperCase() + result.slice(1);
}

export interface CoachImage {
  name: string;
  url: string;
}

/** Форматы, которые умеет сохранять toDataUrl. */
const IMAGE = /\.(?:png|webp|jpe?g)(?:[?#]|$)/i;
const NAME = /^[A-Z][a-z]{1,14}$/;
const MAX_BYTES = 1_500_000;

const isChessComImage = (url: string) => {
  try {
    const { protocol, hostname } = new URL(url);
    return protocol === 'https:' && /(^|\.)(chess\.com|chesscomfiles\.com)$/.test(hostname);
  } catch {
    return false;
  }
};

const cleanName = (text: string | null | undefined) => {
  const name = (text ?? '').replace(/\bcoach\b/gi, '').trim();
  return NAME.test(name) ? name : null;
};

/** Картинки внутри элементов тренера: имя берётся из alt или подписи рядом. */
export function coachesFromDom(doc: Document): CoachImage[] {
  const found: CoachImage[] = [];
  for (const image of doc.querySelectorAll<HTMLImageElement>('[class*="coach" i] img, img[class*="coach" i]')) {
    const holder = image.closest('button, label, li, [role="option"], [class*="item" i]');
    const name = cleanName(image.alt) ?? cleanName(holder?.textContent);
    if (name && IMAGE.test(image.src) && isChessComImage(image.src)) found.push({ name, url: image.src });
  }
  return found;
}

/** Рекурсивно ищет в JSON записи вида «имя и картинка». */
export function coachesFromJson(data: unknown, depth = 0): CoachImage[] {
  if (depth > 6 || data === null || typeof data !== 'object') return [];
  if (Array.isArray(data)) return data.flatMap((item) => coachesFromJson(item, depth + 1));
  const record = data as Record<string, unknown>;
  const strings = Object.entries(record).filter((entry): entry is [string, string] => typeof entry[1] === 'string');
  const name = cleanName(strings.find(([key]) => /^(name|displayName|firstName|title)$/.test(key))?.[1]);
  const url = strings.find(([, value]) => IMAGE.test(value) && isChessComImage(value))?.[1];
  const own = name && url ? [{ name, url }] : [];
  return [...own, ...Object.values(record).flatMap((value) => coachesFromJson(value, depth + 1))];
}

const seenResources = new Set<string>();

/** JSON со списком тренеров, который страница уже запрашивала: повторяем тот же запрос один раз. */
async function coachesFromNetwork(): Promise<CoachImage[]> {
  const urls = performance
    .getEntriesByType('resource')
    .map((entry) => entry.name)
    .filter((url) => /coach/i.test(url) && !IMAGE.test(url) && !/\.(?:svg|js|css|woff2?|mp3|json\.map)(?:[?#]|$)/i.test(url))
    .filter((url) => url.startsWith(location.origin) && !seenResources.has(url))
    .slice(0, 3);
  const lists = await Promise.all(
    urls.map(async (url) => {
      seenResources.add(url);
      try {
        const response = await fetch(url, { credentials: 'same-origin' });
        return response.ok ? coachesFromJson(await response.json()) : [];
      } catch {
        return [];
      }
    }),
  );
  return lists.flat();
}

const SIGNATURES: [string, number[]][] = [
  ['image/png', [0x89, 0x50, 0x4e, 0x47]],
  ['image/jpeg', [0xff, 0xd8, 0xff]],
  ['image/webp', [0x52, 0x49, 0x46, 0x46]],
];

export function toDataUrl(data: ArrayBuffer): string | null {
  const bytes = new Uint8Array(data);
  const type = SIGNATURES.find(([, signature]) => signature.every((byte, i) => bytes[i] === byte))?.[0];
  if (!type || bytes.length > MAX_BYTES) return null;
  let binary = '';
  for (let i = 0; i < bytes.length; i += 0x8000) {
    binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  }
  return `data:${type};base64,${btoa(binary)}`;
}

const failed = new Set<string>();
let running = false;

/** Один проход сбора. Возвращает true, если появились новые портреты. */
export async function harvestCoaches(): Promise<boolean> {
  if (running) return false;
  running = true;
  try {
    const images = [...coachesFromDom(document), ...(await coachesFromNetwork())];
    if (images.length === 0) return false;
    const known = new Map((await getCoaches()).map((coach) => [coach.id, coach]));
    let changed = false;
    for (const { name, url } of images) {
      const id = name.toLowerCase();
      if (known.get(id)?.url === url || failed.has(url)) continue;
      const avatarDataUrl = await downloadBinary(url).then(toDataUrl).catch(() => null);
      if (!avatarDataUrl) {
        failed.add(url);
        continue;
      }
      const coach: StoredCoach = { id, nameRu: coachNameRu(name), avatarDataUrl, url };
      await putCoach(coach);
      known.set(id, coach);
      changed = true;
    }
    return changed;
  } catch {
    // Без IndexedDB остаётся встроенный портрет Дэвида.
    return false;
  } finally {
    running = false;
  }
}
