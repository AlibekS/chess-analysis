import { normalizeResult } from '../core/game';
import type { GameResult } from '../core/types';

/** Чтение признаков страницы Chess.com. Все селекторы вынесены сюда: при редизайне правится один файл. */

export interface GameRef {
  type: 'live' | 'daily';
  id: string;
}

export interface PageInfo {
  kind: 'analysis' | 'game' | 'play' | 'other';
  game: GameRef | null;
}

export const SELECTORS = {
  board: 'wc-chess-board, chess-board',
  moveNode: '.main-line-ply',
  moveText: '.node-highlight-content',
  moveList: 'wc-simple-move-list, vertical-move-list, .move-list, .play-controller-moves',
  result: '.game-result',
  gameOverModal:
    '.game-over-modal-container, .game-over-modal-content, .game-over-modal-shell-content, [data-cy="game-over-modal"]',
  activeControls: [
    '[data-cy*="resign"]',
    '[data-cy*="abort"]',
    '.resign-button-component',
    '.draw-button-component',
    'button[aria-label="Resign"]',
    'button[aria-label="Abort"]',
    'button[aria-label="Offer Draw"]',
    'button[aria-label="Сдаться"]',
    'button[aria-label="Предложить ничью"]',
  ].join(', '),
  playerTop: '.player-component.player-top, #board-layout-player-top',
  playerBottom: '.player-component.player-bottom, #board-layout-player-bottom',
  playerName:
    '[data-test-element="user-tagline-username"], .cc-user-username-component, .user-username-component',
  playerRating: '.user-tagline-rating, .cc-user-rating-white, [data-cy="user-tagline-rating"]',
  sidebar: '#board-layout-sidebar, .board-layout-sidebar',
} as const;

export function isChessComHost(hostname: string): boolean {
  return hostname === 'chess.com' || hostname.endsWith('.chess.com');
}

export function parsePage(pathname: string): PageInfo {
  // Локализованные адреса: /ru/game/live/123
  const path = pathname.replace(/^\/[a-z]{2}(?:[-_][A-Za-z]{2})?(?=\/)/, '');

  const analysisGame = path.match(/^\/analysis\/game\/(live|daily)\/(\d+)(?:\/|$)/);
  if (analysisGame) {
    return {
      kind: 'analysis',
      game: { type: analysisGame[1] as GameRef['type'], id: analysisGame[2]! },
    };
  }
  if (/^\/analysis(?:\/|$)/.test(path)) return { kind: 'analysis', game: null };

  const game =
    path.match(/^\/game\/(?:(live|daily)\/)?(\d+)(?:\/|$)/) ??
    path.match(/^\/(live|daily)\/game\/(\d+)(?:\/|$)/);
  if (game) {
    return { kind: 'game', game: { type: (game[1] ?? 'live') as GameRef['type'], id: game[2]! } };
  }
  if (/^\/(?:game|play|live|daily)(?:\/|$)/.test(path)) return { kind: 'play', game: null };
  return { kind: 'other', game: null };
}

function isVisible(element: Element): boolean {
  return typeof element.checkVisibility === 'function' ? element.checkVisibility() : true;
}

export function readResult(doc: Document): GameResult {
  // Только внутри списка ходов: на странице бывают результаты других партий (архив, лента).
  for (const list of doc.querySelectorAll(SELECTORS.moveList)) {
    const result = normalizeResult(list.querySelector(SELECTORS.result)?.textContent);
    if (result !== '*') return result;
  }
  return '*';
}

export function hasGameOverModal(doc: Document): boolean {
  return [...doc.querySelectorAll(SELECTORS.gameOverModal)].some(isVisible);
}

export function hasActiveControls(doc: Document): boolean {
  return [...doc.querySelectorAll(SELECTORS.activeControls)].some(isVisible);
}
