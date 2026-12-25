import { useEffect, useRef } from 'preact/hooks';
import type { EngineMoveAnalysis, GameMove } from '../core/types';
import { BadgeIcon } from './badges';
import { formatEval } from './format';

interface MoveListProps {
  moves: GameMove[];
  analysis: (EngineMoveAnalysis | null)[];
  selectedPly: number | null;
  onSelect: (ply: number) => void;
}

export function MoveList({ moves, analysis, selectedPly, onSelect }: MoveListProps) {
  const selected = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    selected.current?.scrollIntoView({ block: 'nearest' });
  }, [selectedPly]);

  return (
    <div class="moves card" role="group" aria-label="Ходы партии">
      {moves.flatMap((move, i) => {
        const result = analysis[i];
        const isSelected = move.ply === selectedPly;
        const button = (
          <button
            key={move.ply}
            type="button"
            class="move"
            aria-pressed={isSelected}
            ref={isSelected ? selected : undefined}
            onClick={() => onSelect(move.ply)}
          >
            {result && <BadgeIcon badge={result.badge} />}
            <span>{move.san}</span>
            {result && <span class="score">{formatEval(result.evalAfter, move.color)}</span>}
          </button>
        );
        const number = (
          <span key={`n${move.ply}`} class="number">
            {move.fenBefore.split(' ')[5]}.
          </span>
        );
        if (move.color === 'w') return [number, button];
        // Партия из позиции с ходом чёрных: пустая ячейка вместо хода белых.
        return i === 0 ? [number, <span key="gap">…</span>, button] : [button];
      })}
    </div>
  );
}
