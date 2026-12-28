import { hasSharedStorage, readSetting, writeSetting } from './gm';
import { formatLine } from './explainerRu';
import type { Opening } from './openingBook';
import {
  deleteFinds,
  getCoaches,
  getFinds,
  getReviews,
  putCoach,
  putFinds,
  putReviews,
  replaceGameFinds,
  type StoredCoach,
} from './storage';
import type { AnalyzedMove, BySide, DepthProfile, GameRecord } from './types';

/** Коллекция находок, история разборов и перенос данных между компьютерами. */

export interface StoredReview {
  id: string;
  savedAt: number;
  profile: DepthProfile;
  game: GameRecord;
  opening: Opening;
  moves: AnalyzedMove[];
  accuracy: BySide;
  ratings: BySide;
}

export interface Find {
  /** Партия и номер полухода. */
  id: string;
  gameId: string;
  ply: number;
  savedAt: number;
  badge: 'trilliant' | 'brilliant';
  san: string;
  uci: string;
  color: 'w' | 'b';
  fenBefore: string;
  fenAfter: string;
  /** Сам ход и продолжение по главной линии. */
  fragment: string;
  pgn: string;
  player: string;
  opponent: string;
  date: string | null;
  humanFindPct: number | null;
  sharpness: number | null;
}

/** 53-битный хеш строки (cyrb53): короткий ключ, у которого совпадения практически исключены. */
function hashText(text: string): string {
  let a = 0xdeadbeef;
  let b = 0x41c6ce57;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    a = Math.imul(a ^ code, 2654435761);
    b = Math.imul(b ^ code, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
}

/** Одна и та же партия узнаётся, откуда бы её ни загрузили. */
export function gameIdOf(game: GameRecord): string {
  const players = `${game.white.name}|${game.black.name}`.toLowerCase();
  return hashText(`${players}|${game.initialFen}|${game.moves.map((move) => move.uci).join(' ')}`);
}

export interface Nicks {
  chesscom: string;
  lichess: string;
}

export const NO_NICKS: Nicks = { chesscom: '', lichess: '' };
export const loadNicks = (): Nicks => ({ ...NO_NICKS, ...readSetting<Partial<Nicks>>('nicks', {}) });
export const saveNicks = (nicks: Nicks) => writeSetting('nicks', nicks);

/**
 * За какую сторону играл владелец. Если ник указан, верим только ему: чужие партии коллекцию
 * не пополняют. Без ника подходит нижний игрок на доске (null: он неизвестен).
 */
export function ownSide(game: GameRecord, nicks: Nicks, bottom: 'w' | 'b' | null): 'w' | 'b' | null {
  const own = [nicks.chesscom, nicks.lichess].filter(Boolean).map((nick) => nick.toLowerCase());
  if (own.length === 0) return bottom;
  if (own.includes(game.white.name.toLowerCase())) return 'w';
  return own.includes(game.black.name.toLowerCase()) ? 'b' : null;
}

export function collectFinds(review: StoredReview, side: 'w' | 'b'): Find[] {
  const { game, id: gameId } = review;
  const [player, opponent] = side === 'w' ? [game.white, game.black] : [game.black, game.white];
  return review.moves.flatMap((move) => {
    if (move.color !== side || (move.badge !== 'trilliant' && move.badge !== 'brilliant')) return [];
    return [
      {
        id: `${gameId}:${move.ply}`,
        gameId,
        ply: move.ply,
        savedAt: review.savedAt,
        badge: move.badge,
        san: move.playedSan,
        uci: move.playedUci,
        color: move.color,
        fenBefore: move.fenBefore,
        fenAfter: move.fenAfter,
        fragment: formatLine(move.fenBefore, [move.playedSan, ...move.evalAfter.pvSan], 6),
        pgn: game.pgn,
        player: player.name,
        opponent: opponent.name,
        date: game.date,
        humanFindPct: move.pro?.humanFindPct ?? null,
        sharpness: move.pro?.sharpness ?? null,
      },
    ];
  });
}

/** Для показа хватает десяти полуходов варианта; иначе история занимала бы втрое больше места. */
const STORED_PV = 10;

export const trimReview = (review: StoredReview): StoredReview => ({
  ...review,
  moves: review.moves.map(trimMove),
});

function trimMove(move: AnalyzedMove): AnalyzedMove {
  const trim = (line: AnalyzedMove['evalAfter']) => ({
    ...line,
    pvUci: line.pvUci.slice(0, STORED_PV),
    pvSan: line.pvSan.slice(0, STORED_PV),
  });
  return { ...move, linesBefore: move.linesBefore.map(trim), evalAfter: trim(move.evalAfter) };
}

/** Сохраняет разбор и находки владельца. Возвращает число находок. */
export async function saveReview(review: StoredReview, side: 'w' | 'b' | null): Promise<number> {
  await putReviews([trimReview(review)]);
  return saveFinds(review, side);
}

export async function saveFinds(review: StoredReview, side: 'w' | 'b' | null): Promise<number> {
  if (!side) return 0;
  const finds = collectFinds(review, side);
  await replaceGameFinds(review.id, finds);
  if (hasSharedStorage()) {
    // Версия разбора нужна и тогда, когда находок не осталось: иначе вернулись бы старые.
    const versions = readSetting<Versions>('collectionVersions', {});
    writeSetting('collectionVersions', { ...versions, [review.id]: review.savedAt });
  }
  await syncSharedFinds();
  return finds.length;
}

/** Время последнего разбора каждой партии. */
type Versions = Record<string, number>;

/** Оставляет находки только из последнего разбора каждой партии. */
function latestFinds(finds: Find[], versions: Versions): Find[] {
  const latest = new Map(Object.entries(versions));
  for (const { gameId, savedAt } of finds) latest.set(gameId, Math.max(latest.get(gameId) ?? 0, savedAt));
  return finds.filter((find) => find.savedAt >= latest.get(find.gameId)!);
}

const isFind = (value: unknown): value is Find => {
  const find = value as Partial<Find> | null;
  return (
    typeof find?.id === 'string' &&
    typeof find.gameId === 'string' &&
    typeof find.san === 'string' &&
    typeof find.uci === 'string' &&
    typeof find.fenBefore === 'string' &&
    typeof find.fenAfter === 'string' &&
    typeof find.pgn === 'string' &&
    typeof find.savedAt === 'number' &&
    Number.isInteger(find.ply) &&
    find.ply! > 0 &&
    (find.badge === 'trilliant' || find.badge === 'brilliant')
  );
};

/**
 * Chess.com и сайт разбора держат данные в разных хранилищах браузера. Скрипт работает на обоих
 * адресах и через своё общее хранилище объединяет коллекции.
 */
export async function syncSharedFinds(): Promise<void> {
  if (!hasSharedStorage()) return;
  const shared = readSetting<unknown[]>('collection', []).filter(isFind);
  const local = await getFinds();
  const merged = new Map(local.map((find) => [find.id, find]));
  for (const find of shared) {
    if ((merged.get(find.id)?.savedAt ?? 0) < find.savedAt) merged.set(find.id, find);
  }
  const kept = latestFinds([...merged.values()], readSetting<Versions>('collectionVersions', {}));
  const keptIds = new Set(kept.map((find) => find.id));
  await deleteFinds(local.filter((find) => !keptIds.has(find.id)).map((find) => find.id));
  await putFinds(kept);
  writeSetting('collection', kept);
}

// --- Экспорт и импорт -----------------------------------------------------------------

/** Переносимые настройки. Токены и ключи API в файл не попадают. */
const PORTABLE_SETTINGS = ['nicks', 'coach', 'depthProfile', 'voice'] as const;

export interface Backup {
  format: 'chess-pro-coach';
  version: 1;
  exportedAt: string;
  finds: Find[];
  reviews: StoredReview[];
  coaches: StoredCoach[];
  settings: Record<string, unknown>;
}

export async function exportBackup(): Promise<Backup> {
  const settings: Record<string, unknown> = {};
  for (const key of PORTABLE_SETTINGS) {
    const value = readSetting<unknown>(key, null);
    if (value !== null) settings[key] = value;
  }
  return {
    format: 'chess-pro-coach',
    version: 1,
    exportedAt: new Date().toISOString(),
    finds: await getFinds(),
    reviews: await getReviews(),
    coaches: await getCoaches(),
    settings,
  };
}

const isAnalyzedMove = (value: unknown): boolean => {
  const move = value as Partial<AnalyzedMove> | null;
  return (
    typeof move?.playedUci === 'string' &&
    typeof move.fenBefore === 'string' &&
    Array.isArray(move.linesBefore) &&
    move.linesBefore.length > 0 &&
    Array.isArray(move.evalAfter?.pvSan) &&
    (move.pro === null || Array.isArray(move.pro?.amateurTopMoves))
  );
};

const isReview = (value: unknown): value is StoredReview => {
  const review = value as Partial<StoredReview> | null;
  return (
    typeof review?.id === 'string' &&
    typeof review.savedAt === 'number' &&
    typeof review.game?.pgn === 'string' &&
    Array.isArray(review.game.moves) &&
    Array.isArray(review.moves) &&
    review.moves.length === review.game.moves.length &&
    review.moves.every(isAnalyzedMove) &&
    typeof review.accuracy === 'object' &&
    typeof review.opening === 'object'
  );
};

const isCoach = (value: unknown): value is StoredCoach => {
  const coach = value as Partial<StoredCoach> | null;
  return (
    typeof coach?.id === 'string' &&
    typeof coach.nameRu === 'string' &&
    typeof coach.avatarDataUrl === 'string' &&
    coach.avatarDataUrl.startsWith('data:image/')
  );
};

export interface ImportResult {
  finds: number;
  reviews: number;
}

/** Добавляет данные к имеющимся: при совпадении остаётся более свежая запись. */
export async function importBackup(text: string): Promise<ImportResult> {
  let backup: Partial<Backup>;
  try {
    backup = JSON.parse(text) as Partial<Backup>;
  } catch {
    throw new Error('Это не файл JSON или он повреждён.');
  }
  if (backup?.format !== 'chess-pro-coach') throw new Error('Это файл другой программы.');
  if (backup.version !== 1) throw new Error('Файл создан более новой версией. Обновите скрипт.');

  const newer = <T extends { id: string; savedAt: number }>(incoming: T[], current: T[]) => {
    const known = new Map(current.map((item) => [item.id, item.savedAt]));
    return incoming.filter((item) => (known.get(item.id) ?? 0) < item.savedAt);
  };
  const known = await getReviews();
  // Находка из старого разбора не возвращается, если партию с тех пор разобрали заново.
  const versions: Versions = Object.fromEntries(known.map((review) => [review.id, review.savedAt]));
  const local = await getFinds();
  const incoming = (backup.finds ?? []).filter(isFind);
  const kept = new Set(latestFinds([...local, ...incoming], versions));
  await deleteFinds(local.filter((find) => !kept.has(find)).map((find) => find.id));
  const finds = newer(incoming, local).filter((find) => kept.has(find));
  const reviews = newer((backup.reviews ?? []).filter(isReview), known);
  await putFinds(finds);
  await putReviews(reviews);
  for (const coach of (backup.coaches ?? []).filter(isCoach)) await putCoach(coach);
  for (const key of PORTABLE_SETTINGS) {
    if (backup.settings && key in backup.settings) writeSetting(key, backup.settings[key]);
  }
  await syncSharedFinds();
  return { finds: finds.length, reviews: reviews.length };
}
