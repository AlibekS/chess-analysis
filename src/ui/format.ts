import type { EngineMoveAnalysis } from '../core/types';

export function formatClock(seconds: number): string {
  const whole = Math.floor(seconds);
  const minutes = Math.floor(whole / 60);
  const hours = Math.floor(minutes / 60);
  const pad = (value: number) => String(value).padStart(2, '0');
  const tenths = seconds < 20 ? `,${Math.floor(seconds * 10 + 1e-6) % 10}` : '';
  return hours > 0
    ? `${hours}:${pad(minutes % 60)}:${pad(whole % 60)}`
    : `${minutes}:${pad(whole % 60)}${tenths}`;
}

/** «12. » для хода белых, «12… » для хода чёрных. */
export function moveNumber(move: Pick<EngineMoveAnalysis, 'fenBefore' | 'color'>): string {
  return `${move.fenBefore.split(' ')[5]}${move.color === 'w' ? '. ' : '… '}`;
}
