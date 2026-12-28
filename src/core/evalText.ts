import type { EngineLine } from './types';

/** Оценка для показа: всегда со стороны белых, как принято в шахматных программах. */
export function evalText(line: EngineLine, mover: 'w' | 'b'): string {
  const side = mover === 'w' ? 1 : -1;
  if (line.mateIn === 0) {
    // Мат уже на доске; кто победил, говорит winPct: он всегда со стороны mover.
    const whiteWon = line.winPct >= 50 === (mover === 'w');
    return whiteWon ? '1-0' : '0-1';
  }
  if (line.mateIn !== null) {
    const mate = line.mateIn * side;
    return `${mate > 0 ? '+' : '−'}М${Math.abs(mate)}`;
  }
  const pawns = ((line.scoreCp ?? 0) * side) / 100;
  const text = Math.abs(pawns).toFixed(1).replace('.', ',');
  if (text === '0,0') return text;
  return (pawns > 0 ? '+' : '−') + text;
}
