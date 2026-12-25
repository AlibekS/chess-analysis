import type { MoveBadge, SideAccuracy } from './types';

/** Математика из раздела 5 ТЗ. Этап 1: Win%, точность и базовая шкала ходов. */

const clamp = (min: number, max: number, value: number) => Math.min(max, Math.max(min, value));

export interface Score {
  cp: number | null;
  mate: number | null;
}

/** Вероятность победы по оценке в сантипешках со стороны ходящего игрока. */
export function winPctFromCp(cp: number): number {
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * cp)) - 1);
}

/** Win% по оценке движка. Мат в свою пользу = 100, мат себе (включая mate 0) = 0. */
export function winPctFromScore({ cp, mate }: Score): number {
  if (mate !== null) return mate > 0 ? 100 : 0;
  return winPctFromCp(cp ?? 0);
}

/** Потеря вероятности победы. */
export function winLoss(winBefore: number, winAfter: number): number {
  return Math.max(0, winBefore - winAfter);
}

/** Точность одного хода, 0..100. */
export function moveAccuracy(deltaW: number): number {
  return clamp(0, 100, 103.1668 * Math.exp(-0.04354 * deltaW) - 3.1669);
}

/** Базовая классификация по Delta Win% (таблица 4.2). Границы включаются в более мягкую категорию. */
export function classifyMove(deltaW: number, isEngineBest: boolean): MoveBadge {
  if (isEngineBest || deltaW <= 1.5) return 'best';
  if (deltaW <= 3.5) return 'excellent';
  if (deltaW <= 6.5) return 'good';
  if (deltaW <= 12) return 'inaccuracy';
  if (deltaW <= 22) return 'mistake';
  return 'blunder';
}

function standardDeviation(values: number[]): number {
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
  return Math.sqrt(values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / values.length);
}

export interface AccuracyInput {
  color: 'w' | 'b';
  accuracy: number;
}

/**
 * Точность партии по методике Lichess: среднее между взвешенным по волатильности
 * и гармоническим средним точностей ходов.
 *
 * @param whiteWinPcts Win% белых во всех позициях партии (на одну больше, чем ходов)
 */
export function gameAccuracy(whiteWinPcts: number[], moves: AccuracyInput[]): SideAccuracy {
  if (whiteWinPcts.length !== moves.length + 1) {
    throw new Error('Число позиций должно быть на единицу больше числа ходов');
  }
  const size = Math.min(clamp(2, 8, Math.floor(moves.length / 10)), whiteWinPcts.length);
  const weights = moves.map((_, i) => {
    const start = Math.max(0, i + 2 - size);
    return clamp(0.5, 12, standardDeviation(whiteWinPcts.slice(start, start + size)));
  });

  const forColor = (color: 'w' | 'b'): number | null => {
    let weightSum = 0;
    let weighted = 0;
    let inverse = 0;
    let count = 0;
    moves.forEach((move, i) => {
      if (move.color !== color) return;
      const weight = weights[i]!;
      weightSum += weight;
      weighted += weight * move.accuracy;
      inverse += 1 / Math.max(1, move.accuracy);
      count += 1;
    });
    if (count === 0) return null;
    return clamp(0, 100, (weighted / weightSum + count / inverse) / 2);
  };

  return { white: forColor('w'), black: forColor('b') };
}
