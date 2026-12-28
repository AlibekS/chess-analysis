import type { GameRecord } from './types';

/** Адрес полноэкранного сайта на GitHub Pages. */
export const SITE_URL = 'https://alibeks.github.io/chess-analysis/';

export const isSiteHost = () => location.href.startsWith(SITE_URL);

export interface Handoff {
  pgn: string;
  /** За кого смотреть доску. */
  side: 'w' | 'b';
  /** Ход, на котором открыть разбор. */
  ply: number | null;
  /** Владелец играл за side: его находки идут в коллекцию. */
  isOwn: boolean;
  /** Партию передал userscript: готовый разбор может лежать в общем хранилище. */
  fromScript: boolean;
}

/**
 * Партия целиком хранится в адресе после #: эта часть не уходит на сервер, а страницу можно
 * обновить, открыть в другой вкладке или сохранить в закладки.
 */
export function gameHash({ pgn, side, ply = null, isOwn = false, fromScript = false }: Partial<Handoff> & Pick<Handoff, 'pgn' | 'side'>): string {
  const params = new URLSearchParams({ pgn, side });
  if (ply !== null) params.set('ply', String(ply));
  if (isOwn) params.set('own', '1');
  if (fromScript) params.set('from', 'script');
  return params.toString();
}

export const fenHash = (fen: string) => new URLSearchParams({ fen }).toString();

export const handoffUrl = (game: GameRecord, side: 'w' | 'b') =>
  `${SITE_URL}#${gameHash({ pgn: game.pgn, side, isOwn: true, fromScript: true })}`;

export function readHandoff(hash: string): Handoff | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const pgn = params.get('pgn');
  if (!pgn) return null;
  const ply = Number(params.get('ply'));
  return {
    pgn,
    side: params.get('side') === 'b' ? 'b' : 'w',
    ply: Number.isInteger(ply) && ply > 0 ? ply : null,
    isOwn: params.get('own') === '1',
    fromScript: params.get('from') === 'script',
  };
}

export const readFen = (hash: string) => new URLSearchParams(hash.replace(/^#/, '')).get('fen');
