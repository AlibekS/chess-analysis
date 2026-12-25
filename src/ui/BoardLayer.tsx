import { render } from 'preact';
import { SELECTORS } from '../adapters/chesscomPage';
import type { MoveBadge } from '../core/types';
import { BadgeIcon } from './badges';

/** Что нарисовать поверх доски Chess.com. */
export interface BoardScene {
  /** Позиция, к которой относятся стрелка и значок. */
  fen: string;
  arrow?: { from: string; to: string };
  highlights?: string[];
  badge?: { square: string; badge: MoveBadge };
  /** Показать свою доску сразу: вариант из анализа на странице не разыгрывается. */
  isVariation?: boolean;
}

const PIECES = Object.fromEntries(
  Object.entries(
    import.meta.glob<string>('../../assets/pieces/*.svg', { query: '?raw', import: 'default', eager: true }),
  ).map(([path, svg]) => [
    path.match(/(\w+)\.svg$/)![1]!,
    svg.replace(/^<svg[^>]*>|<\/svg>\s*$/g, ''),
  ]),
);

type Placement = Map<string, string>;

function placementOf(fen: string): Placement {
  const result: Placement = new Map();
  fen.split(' ')[0]!.split('/').forEach((row, index) => {
    let file = 0;
    for (const symbol of row) {
      if (/\d/.test(symbol)) file += Number(symbol);
      else {
        const isBlack = symbol === symbol.toLowerCase();
        result.set('abcdefgh'[file]! + (8 - index), (isBlack ? 'b' : 'w') + symbol.toUpperCase());
        file += 1;
      }
    }
  });
  return result;
}

/** Фигуры на доске страницы: <div class="piece wn square-52"> означает белого коня на e2. */
export function readPlacement(board: Element): Placement {
  const result: Placement = new Map();
  for (const piece of (board.shadowRoot ?? board).querySelectorAll('.piece')) {
    const names = [...piece.classList];
    const type = names.find((name) => /^[wb][pnbrqk]$/.test(name));
    const square = names.map((name) => name.match(/^square-([1-8])([1-8])$/)).find(Boolean);
    if (type && square) {
      result.set('abcdefgh'[Number(square[1]) - 1]! + square[2], type[0] + type[1]!.toUpperCase());
    }
  }
  return result;
}

export function showsPosition(board: Element, fen: string): boolean {
  const expected = placementOf(fen);
  const actual = readPlacement(board);
  return actual.size === expected.size && [...expected].every(([square, piece]) => actual.get(square) === piece);
}

/** Координаты левого верхнего угла клетки в единицах «одна клетка». */
export function cellOf(square: string, flipped: boolean): { x: number; y: number } {
  const file = square.charCodeAt(0) - 97;
  const rank = Number(square[1]) - 1;
  return flipped ? { x: 7 - file, y: rank } : { x: file, y: 7 - rank };
}

function Arrow({ from, to, flipped }: { from: string; to: string; flipped: boolean }) {
  const a = cellOf(from, flipped);
  const b = cellOf(to, flipped);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const length = Math.hypot(dx, dy);
  const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
  const tip = length - 0.05;
  return (
    <path
      class="arrow"
      transform={`translate(${a.x + 0.5} ${a.y + 0.5}) rotate(${angle})`}
      d={`M0.3 -0.11H${tip - 0.38}V-0.27L${tip} 0L${tip - 0.38} 0.27V0.11H0.3Z`}
      fill="#5fa624"
      fill-opacity="0.85"
    />
  );
}

export function SceneView({ scene, flipped, virtual }: { scene: BoardScene; flipped: boolean; virtual: boolean }) {
  const files = 'abcdefgh';
  return (
    <svg viewBox="0 0 8 8" width="100%" height="100%" aria-hidden="true">
      {virtual && (
        <g class="virtual">
          {Array.from({ length: 64 }, (_, i) => {
            const x = i % 8;
            const y = Math.floor(i / 8);
            return <rect key={i} x={x} y={y} width="1.01" height="1.01" fill={(x + y) % 2 ? '#739552' : '#ebecd0'} />;
          })}
          {Array.from({ length: 8 }, (_, i) => {
            const rank = flipped ? i + 1 : 8 - i;
            const file = files[flipped ? 7 - i : i];
            return (
              <g key={`c${i}`} font-size="0.2" font-weight="700" font-family="Arial, sans-serif">
                <text x="0.05" y={i + 0.22} fill={i % 2 ? '#ebecd0' : '#739552'}>{rank}</text>
                <text x={i + 0.95} y="7.94" text-anchor="end" fill={i % 2 ? '#739552' : '#ebecd0'}>{file}</text>
              </g>
            );
          })}
        </g>
      )}
      {scene.highlights?.map((square) => {
        const { x, y } = cellOf(square, flipped);
        return <rect key={`h${square}`} x={x} y={y} width="1" height="1" fill="#f5d84a" fill-opacity="0.5" />;
      })}
      {virtual &&
        [...placementOf(scene.fen)].map(([square, piece]) => {
          const { x, y } = cellOf(square, flipped);
          return (
            <svg
              key={`${square}${piece}`}
              x={x}
              y={y}
              width="1"
              height="1"
              viewBox="0 0 45 45"
              dangerouslySetInnerHTML={{ __html: PIECES[piece]! }}
            />
          );
        })}
      {scene.arrow && <Arrow {...scene.arrow} flipped={flipped} />}
      {scene.badge && <BoardBadge {...scene.badge} flipped={flipped} />}
    </svg>
  );
}

/** Значок хода в углу клетки; у края доски сдвигается внутрь, чтобы не обрезаться. */
function BoardBadge({ square, badge, flipped }: { square: string; badge: MoveBadge; flipped: boolean }) {
  const { x, y } = cellOf(square, flipped);
  return (
    <svg x={Math.min(x + 0.72, 7.56)} y={Math.max(y - 0.16, 0.02)} width="0.42" height="0.42" viewBox="0 0 20 20">
      <BadgeIcon badge={badge} />
    </svg>
  );
}

/** Доске даём время доиграть анимацию, прежде чем решить, что она показывает не ту позицию. */
const SETTLE_MS = 450;

/**
 * Неблокирующий слой поверх доски. Если доска страницы уже показывает нужную позицию, рисуются
 * только стрелка и значок. Если нет (вариант из анализа, вставленный PGN, другая вёрстка),
 * слой сам рисует позицию, поэтому стрелка никогда не относится к чужой расстановке.
 */
export class BoardLayer {
  private scene: BoardScene | null = null;
  private shownAt = 0;
  /** Доска страницы уже показывала нужную позицию. */
  private hasMatched = false;
  private board: Element | null = null;
  private timer: ReturnType<typeof setTimeout> | undefined;
  private readonly resize = new ResizeObserver(() => this.draw());
  private readonly mutations = new MutationObserver(() => this.draw());

  constructor(
    private readonly host: HTMLElement,
    private readonly root: ShadowRoot,
  ) {
    host.style.cssText = 'position:fixed;display:none;pointer-events:none;z-index:100;';
    window.addEventListener('scroll', () => this.draw(), { capture: true, passive: true });
    window.addEventListener('resize', () => this.draw());
  }

  show(scene: BoardScene | null): void {
    this.scene = scene;
    this.shownAt = Date.now();
    this.hasMatched = false;
    this.refresh();
  }

  /** Вызывается периодически: Chess.com может пересоздать доску без перезагрузки страницы. */
  refresh(): void {
    const board = this.scene ? document.querySelector(SELECTORS.board) : null;
    if (board !== this.board) {
      this.resize.disconnect();
      this.mutations.disconnect();
      this.board = board;
      if (board) {
        this.resize.observe(board);
        this.mutations.observe(board, { attributes: true, attributeFilter: ['class'], childList: true, subtree: true });
      }
    }
    this.draw();
  }

  private draw(): void {
    clearTimeout(this.timer);
    const { scene, board, host } = this;
    if (!scene || !board?.isConnected) {
      host.style.display = 'none';
      return;
    }
    const box = board.getBoundingClientRect();
    const matches = !scene.isVariation && showsPosition(board, scene.fen);
    if (matches) this.hasMatched = true;
    else if (this.hasMatched) {
      // Пользователь сам листает партию на доске страницы: не закрываем её своей.
      host.style.display = 'none';
      return;
    }
    const waited = Date.now() - this.shownAt;
    if (!matches && !scene.isVariation && waited < SETTLE_MS) {
      // До конца анимации прячем старые пометки: они относятся к прошлому ходу.
      host.style.display = 'none';
      this.timer = setTimeout(() => this.draw(), SETTLE_MS - waited);
      return;
    }
    if (!host.isConnected) document.body.append(host);
    Object.assign(host.style, {
      display: 'block',
      left: `${box.left}px`,
      top: `${box.top}px`,
      width: `${box.width}px`,
      height: `${box.height}px`,
    });
    render(
      <SceneView scene={scene} flipped={board.classList.contains('flipped')} virtual={!matches} />,
      this.root,
    );
  }
}
