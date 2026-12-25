import type { MoveBadge, BySide } from './types';

/** Математика из раздела 5 ТЗ: Win%, точность, острота, категории ходов и рейтинг*. */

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
export function gameAccuracy(whiteWinPcts: number[], moves: AccuracyInput[]): BySide {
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

// --- Pro-метрики -----------------------------------------------------------------

/** Потеря Win%, начиная с которой человеческий ход считается ошибкой в расчёте остроты. */
export const HUMAN_BLUNDER_LOSS = 10;

/** Острота 0..100: разрыв между первой и второй линией плюс вероятность ошибки человека. */
export function sharpness(gap: number, blunderProbability: number): number {
  return clamp(0, 100, Math.round(1.1 * gap + 55 * blunderProbability));
}

export interface MoveFacts {
  deltaW: number;
  isEngineBest: boolean;
  /** Win% первой и второй линии до хода; second = null, если легальный ход единственный. */
  winBefore: number;
  winSecond: number | null;
  winAfter: number;
  isSacrifice: boolean;
  inBook: boolean;
  /** Взятие на поле, где соперник только что побил: такой ход очевиден. */
  isRecapture: boolean;
  /** Предыдущий ход соперника был ошибкой или зевком. */
  punishesError: boolean;
  /** Вероятность сыгранного хода по Maia, 0..1; null, если модель недоступна. */
  humanProbability: number | null;
  /** Насколько вероятнее ошибка соперника, чем после первой линии, 0..1. */
  trickGain: number | null;
}

/** Разрыв между первой и второй линией. У единственного легального хода выбора нет. */
export function lineGap({ winBefore, winSecond }: Pick<MoveFacts, 'winBefore' | 'winSecond'>): number {
  return winSecond === null ? 0 : Math.max(0, winBefore - winSecond);
}

function isTrilliant(f: MoveFacts): boolean {
  if (f.humanProbability === null) return false;
  // Большой разрыв с первой линией и малая потеря совместимы только из-за шума двух оценок.
  return (
    f.isEngineBest &&
    f.deltaW <= 2 &&
    lineGap(f) >= 12 &&
    f.winBefore >= 15 &&
    f.winBefore <= 88 &&
    f.humanProbability <= (f.isSacrifice ? 0.08 : 0.05)
  );
}

function isBrilliant(f: MoveFacts): boolean {
  if (f.winSecond === null) return false;
  // В уже выигранной позиции жертва блестящая, только если это сильнейший ход, а не лишняя отдача.
  const isNeeded = f.winBefore <= 88 || f.isEngineBest;
  if (f.isSacrifice && isNeeded && f.deltaW <= 3 && f.winAfter >= 45) return true;
  return (
    f.isEngineBest &&
    f.humanProbability !== null &&
    f.deltaW <= 2 &&
    lineGap(f) >= 8 &&
    f.humanProbability <= 0.12 &&
    f.winBefore >= 20 &&
    f.winBefore <= 85
  );
}

/**
 * Замечательный ход. ТЗ задаёт его словами: единственный сильный ход, который наказывает
 * зевок, спасает позицию или является трудным защитным ресурсом. Числа подобраны под них.
 */
function isGreat(f: MoveFacts): boolean {
  if (!f.isEngineBest || f.winSecond === null || f.isRecapture || lineGap(f) < 12) return false;
  // Ход, который видит почти каждый, замечательным не считается.
  if (f.humanProbability !== null && f.humanProbability > 0.7) return false;
  const saves = f.winBefore >= 45 && f.winSecond <= 40;
  const hardDefence =
    f.winBefore < 50 && f.humanProbability !== null && f.humanProbability <= 0.2;
  return f.punishesError || saves || hardDefence;
}

function isTricky(f: MoveFacts): boolean {
  return f.deltaW >= 3 && f.deltaW <= 10 && f.trickGain !== null && f.trickGain >= 0.15;
}

/** Полная шкала из таблицы 4.2. */
export function classifyFull(f: MoveFacts): MoveBadge {
  if (f.inBook) return 'book';
  if (isTrilliant(f)) return 'trilliant';
  if (isBrilliant(f)) return 'brilliant';
  if (isGreat(f)) return 'great';
  if (isTricky(f)) return 'tricky';
  return classifyMove(f.deltaW, f.isEngineBest);
}

const EXPECTED_ACCURACY_AT_1500 = 74;
const EXPECTED_ACCURACY_PER_POINT = 0.006;

/**
 * Ожидаемая точность партии для рейтинга. Прямая подобрана по 72 партиям турнира Lichess
 * (рейтинги 950..3000), посчитанным этой же формулой точности.
 */
export function expectedAccuracy(elo: number): number {
  return EXPECTED_ACCURACY_AT_1500 + (elo - 1500) * EXPECTED_ACCURACY_PER_POINT;
}

/** Рейтинг* за партию. В короткой партии (меньше 12 ходов) отклонение от базы ослабляется. */
export function gameElo(baseElo: number, accuracy: number, moveCount: number): number {
  const confidence = Math.min(1, moveCount / 12);
  const shift = (accuracy - expectedAccuracy(baseElo)) * 22 * confidence;
  return Math.round(clamp(400, 2900, baseElo + shift));
}

/** Вклад хода в рейтинг*: насколько он точнее ожидаемого от игрока, с весом остроты. */
export function moveRatingDelta(
  accuracy: number,
  expectedHumanAccuracy: number,
  positionSharpness: number,
): number {
  const factor = 0.5 + (1.5 * positionSharpness) / 100;
  // «+ 0» убирает отрицательный ноль.
  return Math.round((accuracy - expectedHumanAccuracy) * factor) + 0;
}
