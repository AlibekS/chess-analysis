import {
  completeHeaders,
  gameFromMoves,
  gameFromPgn,
  parseRating,
  UnsupportedVariantError,
} from '../core/game';
import { pageWindow } from '../core/gm';
import { decodeTcn } from '../core/tcn';
import type { GameRecord } from '../core/types';
import { parsePage, readResult, SELECTORS } from './chesscomPage';
import { finishedServerGame } from './fairPlayGuard';

interface BoardElement extends Element {
  game?: { getPGN?: () => string };
}

function fromServer(): GameRecord | null {
  const { game: ref } = parsePage(location.pathname);
  const game = ref && finishedServerGame(ref);
  if (!game) return null;
  if (!game.isStandardChess) {
    throw new UnsupportedVariantError('Это не классические шахматы: такой вариант не анализируется.');
  }
  return gameFromMoves({
    source: 'chesscom-api',
    moves: decodeTcn(game.moveListTcn),
    headers: game.headers,
    clocksSec: game.clocksSec,
  });
}

function readPlayer(doc: Document, selector: string) {
  const root = doc.querySelector(selector);
  return {
    name: root?.querySelector(SELECTORS.playerName)?.textContent?.trim() || null,
    rating: parseRating(root?.querySelector(SELECTORS.playerRating)?.textContent),
  };
}

/** Игроки, рейтинги и результат со страницы, с учётом переворота доски. */
export function readDomHeaders(doc: Document): Record<string, string | number | null> {
  const flipped = doc.querySelector(SELECTORS.board)?.classList.contains('flipped') ?? false;
  const top = readPlayer(doc, SELECTORS.playerTop);
  const bottom = readPlayer(doc, SELECTORS.playerBottom);
  const [white, black] = flipped ? [top, bottom] : [bottom, top];
  return {
    White: white.name,
    Black: black.name,
    WhiteElo: white.rating,
    BlackElo: black.rating,
    Result: readResult(doc),
  };
}

/** Текст хода: фигура хранится в data-figurine иконки, остальное обычным текстом. */
function readSan(node: Element): string {
  const parts: string[] = [];
  const visit = (current: Node) => {
    if (current.nodeType === Node.TEXT_NODE) {
      parts.push(current.textContent ?? '');
    } else if (current instanceof Element) {
      const figurine = current.getAttribute('data-figurine');
      if (figurine) parts.push(figurine);
      else current.childNodes.forEach(visit);
    }
  };
  visit(node.querySelector(SELECTORS.moveText) ?? node);
  return toLatinSan(parts.join('').replace(/\s+/g, ''));
}

const RU_PIECES: Record<string, string> = { Кр: 'K', Ф: 'Q', Л: 'R', С: 'B', К: 'N' };
const RU_FILES: Record<string, string> = { а: 'a', с: 'c', е: 'e', х: 'x' };

/** Русская запись ходов («Кf3», «Сb5», «0-0») в международную, которую понимает chess.js. */
export function toLatinSan(text: string): string {
  if (/^[0OО]-[0OО]/.test(text)) return text.replace(/[0О]/g, 'O');
  return text
    .replace(/^(?:Кр|[ФЛСК])/, (piece) => RU_PIECES[piece]!)
    .replace(/=?([ФЛСК])(?=[+#]?$)/, (_all, piece: string) => `=${RU_PIECES[piece]}`)
    .replace(/[асех]/g, (letter) => RU_FILES[letter]!);
}

export function gameFromMoveList(doc: Document): GameRecord | null {
  for (const list of doc.querySelectorAll(SELECTORS.moveList)) {
    const moves = [...list.querySelectorAll(SELECTORS.moveNode)].map(readSan).filter(Boolean);
    if (moves.length > 0) {
      return gameFromMoves({ source: 'chesscom-dom', moves, headers: readDomHeaders(doc) });
    }
  }
  return null;
}

function fromBoard(): GameRecord | null {
  const board = pageWindow().document.querySelector<BoardElement>(SELECTORS.board);
  const pgn = board?.game?.getPGN?.();
  if (!pgn) return null;
  return completeHeaders(gameFromPgn(pgn, 'chesscom-board'), readDomHeaders(document));
}

/**
 * Забирает партию с открытой страницы: ответ сервера, затем объект доски, затем список ходов.
 * null означает, что нужна ручная вставка PGN.
 */
export function captureGame(): GameRecord | null {
  for (const read of [fromServer, fromBoard, () => gameFromMoveList(document)]) {
    try {
      const game = read();
      if (game) return game;
    } catch (error) {
      if (error instanceof UnsupportedVariantError) throw error;
      console.warn('[Chess Pro Coach] Источник партии пропущен:', error);
    }
  }
  return null;
}

/**
 * Показывает ход на доске Chess.com: нажимает его в собственном списке ходов страницы.
 * Если список не найден или в нём другая партия, доска остаётся как была.
 */
export function showPlyOnBoard(ply: number, totalPlies: number): boolean {
  for (const list of document.querySelectorAll(SELECTORS.moveList)) {
    const nodes = list.querySelectorAll(SELECTORS.moveNode);
    if (nodes.length !== totalPlies || ply < 1) continue;
    const node = nodes[ply - 1]!;
    const target = node.querySelector(SELECTORS.moveText) ?? node;
    const init = { bubbles: true, cancelable: true, composed: true, button: 0 };
    target.dispatchEvent(new PointerEvent('pointerdown', { ...init, isPrimary: true }));
    target.dispatchEvent(new MouseEvent('mousedown', init));
    target.dispatchEvent(new PointerEvent('pointerup', { ...init, isPrimary: true }));
    target.dispatchEvent(new MouseEvent('mouseup', init));
    target.dispatchEvent(new MouseEvent('click', init));
    return true;
  }
  return false;
}

const LAUNCHER_ID = 'chess-pro-coach-launcher';

/**
 * Держит хост кнопки в правой колонке (или плавающим, если колонка не найдена).
 * Chess.com перерисовывает страницу без перезагрузки, поэтому вызывается периодически.
 */
export function mountLauncher(host: HTMLElement, visible: boolean): void {
  if (!visible) {
    host.remove();
    return;
  }
  host.id = LAUNCHER_ID;
  const sidebar = document.querySelector(SELECTORS.sidebar);
  const parent = sidebar ?? document.body;
  if (host.parentElement === parent) return;
  host.style.cssText = sidebar
    ? 'display:block;flex:none;'
    : 'position:fixed;right:16px;bottom:16px;z-index:2147483000;';
  parent.prepend(host);
}
