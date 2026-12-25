import { useState } from 'preact/hooks';
import type { AnalyzedMove, EngineMoveAnalysis } from '../core/types';
import { BADGES } from './badges';
import { evalText } from '../core/evalText';
import { moveNumber } from './format';

const WIDTH = 396;
const HEIGHT = 92;

interface EvalGraphProps {
  moves: (AnalyzedMove | null)[];
  selectedPly: number | null;
  onSelect: (ply: number) => void;
}

/** Win% белых после хода. */
export function whiteWinPct(move: EngineMoveAnalysis): number {
  return move.color === 'w' ? move.evalAfter.winPct : 100 - move.evalAfter.winPct;
}

/** График шансов белых: белая область снизу, маркеры в ключевых моментах. */
export function EvalGraph({ moves, selectedPly, onSelect }: EvalGraphProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const first = moves[0];
  if (!first) return null;

  const x = (ply: number) => (ply / moves.length) * WIDTH;
  const y = (win: number) => HEIGHT - (win / 100) * HEIGHT;
  const start = first.linesBefore[0]!.winPct;
  const points = [{ ply: 0, win: first.color === 'w' ? start : 100 - start }];
  for (const move of moves) if (move) points.push({ ply: move.ply, win: whiteWinPct(move) });
  const line = points.map(({ ply, win }) => `${x(ply).toFixed(1)},${y(win).toFixed(1)}`).join(' L');
  const end = x(points.at(-1)!.ply).toFixed(1);

  const plyAt = (event: PointerEvent | MouseEvent) => {
    const box = (event.currentTarget as Element).getBoundingClientRect();
    const ply = Math.round(((event.clientX - box.left) / box.width) * moves.length);
    return Math.min(moves.length, Math.max(1, ply));
  };
  const active = hovered === null ? null : moves[hovered - 1];
  const guide = hovered ?? selectedPly;

  return (
    <div class="graph">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        role="img"
        aria-label="График шансов белых по ходам партии. Те же оценки есть в списке ходов."
        onPointerMove={(event) => setHovered(plyAt(event))}
        onPointerLeave={() => setHovered(null)}
        onClick={(event) => onSelect(plyAt(event))}
      >
        <path d={`M0,${HEIGHT} L${line} L${end},${HEIGHT} Z`} fill="#f1efec" />
        <line x1="0" x2={WIDTH} y1={HEIGHT / 2} y2={HEIGHT / 2} class="middle" />
        {guide !== null && <line x1={x(guide)} x2={x(guide)} y1="0" y2={HEIGHT} class="guide" />}
      </svg>
      {moves.map(
        (move) =>
          move?.isKeyMoment && (
            <span
              key={move.ply}
              class="marker"
              style={{
                left: `${(move.ply / moves.length) * 100}%`,
                top: `${100 - whiteWinPct(move)}%`,
                background: BADGES[move.badge].color,
              }}
            />
          ),
      )}
      {active && (
        <div
          class="tooltip"
          style={
            hovered! > moves.length / 2
              ? { right: `${100 - (hovered! / moves.length) * 100}%` }
              : { left: `${(hovered! / moves.length) * 100}%` }
          }
        >
          <b>{evalText(active.evalAfter, active.color)}</b> {moveNumber(active)}
          {active.playedSan}, {BADGES[active.badge].labelRu.toLowerCase()}
        </div>
      )}
    </div>
  );
}
