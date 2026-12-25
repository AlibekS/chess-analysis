import type { GameRecord } from './types';

/** Адрес полноэкранного сайта на GitHub Pages. */
export const SITE_URL = 'https://alibeks.github.io/chess-analysis/';

export const isSiteHost = () => location.href.startsWith(SITE_URL);

export interface Handoff {
  pgn: string;
  /** За кого смотреть доску. */
  side: 'w' | 'b';
  /** Партию передал userscript: готовый разбор может лежать в общем хранилище. */
  fromScript: boolean;
}

/** Партия передаётся в адресе после #: эта часть не уходит на сервер. */
export function handoffUrl(game: GameRecord, side: 'w' | 'b'): string {
  const params = new URLSearchParams({ pgn: game.pgn, side, from: 'script' });
  return `${SITE_URL}#${params}`;
}

export function readHandoff(hash: string): Handoff | null {
  const params = new URLSearchParams(hash.replace(/^#/, ''));
  const pgn = params.get('pgn');
  return pgn
    ? { pgn, side: params.get('side') === 'b' ? 'b' : 'w', fromScript: params.get('from') === 'script' }
    : null;
}
