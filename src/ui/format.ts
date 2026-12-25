import type { EngineLine, EngineMoveAnalysis } from '../core/types';

/** Оценка для показа: всегда со стороны белых, как принято в шахматных программах. */
export function formatEval(line: EngineLine, mover: 'w' | 'b'): string {
  const side = mover === 'w' ? 1 : -1;
  if (line.mateIn === 0) return mover === 'w' ? '1-0' : '0-1';
  if (line.mateIn !== null) {
    const mate = line.mateIn * side;
    return `${mate > 0 ? '+' : '−'}М${Math.abs(mate)}`;
  }
  const pawns = ((line.scoreCp ?? 0) * side) / 100;
  const text = Math.abs(pawns).toFixed(1).replace('.', ',');
  if (text === '0,0') return text;
  return (pawns > 0 ? '+' : '−') + text;
}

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

/** Короткая фактическая реплика. Развёрнутые пояснения появятся на этапе 3. */
export function describeMove(move: EngineMoveAnalysis): string {
  if (move.evalAfter.mateIn === 0) return 'Мат! Партия завершена.';
  const best = `${move.bestSan} (${formatEval(move.linesBefore[0]!, move.color)})`;
  const isFirstLine = move.playedUci === move.bestUci;
  switch (move.badge) {
    case 'trilliant':
      return 'Триллиант! Единственный ход, который почти никто не находит.';
    case 'brilliant':
      return isFirstLine ? 'Блестяще! Это сильнейший ход.' : `Блестяще! Не уступает первой линии ${best}.`;
    case 'great':
      return 'Замечательно! Единственный сильный ход в этой позиции.';
    case 'book':
      return 'Теоретический ход.';
    case 'tricky':
      return `Авантюрно! Объективно сильнее ${best}, но сопернику теперь легко ошибиться.`;
    case 'best':
      return isFirstLine
        ? 'Сильнейший ход: первая линия Stockfish.'
        : `Не уступает первой линии ${best}.`;
    case 'excellent':
      return `Отличный ход. Чуть точнее ${best}.`;
    case 'good':
      return `Неплохой ход, но сильнее ${best}.`;
    case 'inaccuracy':
      return `Неточность. Сильнее было ${best}.`;
    case 'mistake':
      return `Ошибка. Следовало играть ${best}.`;
    default:
      return `Зевок. Следовало играть ${best}.`;
  }
}
