import { describe, expect, it } from 'vitest';
import {
  classifyFull,
  classifyMove,
  expectedAccuracy,
  gameAccuracy,
  gameElo,
  lineGap,
  moveAccuracy,
  type MoveFacts,
  moveRatingDelta,
  sharpness,
  winLoss,
  winPctFromCp,
  winPctFromScore,
} from '../src/core/metrics';

describe('Win%', () => {
  it('симметричен и равен 50 при равенстве', () => {
    expect(winPctFromCp(0)).toBe(50);
    expect(winPctFromCp(250) + winPctFromCp(-250)).toBeCloseTo(100);
  });
  it('совпадает с формулой Lichess', () => {
    expect(winPctFromCp(100)).toBeCloseTo(59.1, 1);
    expect(winPctFromCp(300)).toBeCloseTo(75.11, 1);
  });
  it('мат в свою пользу 100, мат себе и мат на доске 0', () => {
    expect(winPctFromScore({ cp: null, mate: 5 })).toBe(100);
    expect(winPctFromScore({ cp: null, mate: -5 })).toBe(0);
    expect(winPctFromScore({ cp: null, mate: 0 })).toBe(0);
  });
});

describe('точность хода', () => {
  it('без потерь 100, при крупной потере стремится к 0', () => {
    expect(moveAccuracy(0)).toBeCloseTo(100, 3);
    expect(moveAccuracy(10)).toBeCloseTo(63.58, 1);
    expect(moveAccuracy(100)).toBe(0);
  });
  it('улучшение позиции не считается потерей', () => {
    expect(winLoss(50, 60)).toBe(0);
    expect(winLoss(60, 50)).toBe(10);
  });
});

describe('базовая классификация', () => {
  it.each([
    [0, 'best'],
    [1.5, 'best'],
    [1.51, 'excellent'],
    [3.5, 'excellent'],
    [3.51, 'good'],
    [6.5, 'good'],
    [6.51, 'inaccuracy'],
    [12, 'inaccuracy'],
    [12.01, 'mistake'],
    [22, 'mistake'],
    [22.01, 'blunder'],
  ] as const)('потеря %s%% → %s', (delta, badge) => {
    expect(classifyMove(delta, false)).toBe(badge);
  });
  it('первая линия движка всегда лучший ход', () => {
    expect(classifyMove(30, true)).toBe('best');
  });
});

describe('точность партии', () => {
  const alternating = (accuracies: number[]) =>
    accuracies.map((accuracy, i) => ({ color: i % 2 ? ('b' as const) : ('w' as const), accuracy }));

  it('безошибочная партия даёт 100 обеим сторонам', () => {
    const result = gameAccuracy(Array(11).fill(50), alternating(Array(10).fill(100)));
    expect(result.white).toBeCloseTo(100);
    expect(result.black).toBeCloseTo(100);
  });
  it('зевок снижает точность только своей стороны и сильнее простого среднего', () => {
    const wins = [50, 50, 50, 50, 50, 10, 10, 10, 10, 10, 10];
    const accuracies = Array(10).fill(100);
    accuracies[4] = 15;
    const result = gameAccuracy(wins, alternating(accuracies));
    expect(result.black).toBeCloseTo(100);
    expect(result.white!).toBeLessThan((400 + 15) / 5);
  });
  it('работает на партии в один ход, где чёрные не ходили', () => {
    const result = gameAccuracy([50, 50], [{ color: 'w', accuracy: 90 }]);
    expect(result.white).toBeCloseTo(90);
    expect(result.black).toBeNull();
  });
  it('требует согласованной длины данных', () => {
    expect(() => gameAccuracy([50], [{ color: 'w', accuracy: 90 }])).toThrow();
  });
});

const facts = (change: Partial<MoveFacts> = {}): MoveFacts => ({
  deltaW: 0,
  isEngineBest: true,
  winBefore: 60,
  winSecond: 58,
  winAfter: 60,
  isSacrifice: false,
  inBook: false,
  isRecapture: false,
  punishesError: false,
  humanProbability: 0.4,
  trickGain: null,
  ...change,
});

describe('острота', () => {
  it('растёт с разрывом линий и вероятностью ошибки, но не выходит за 0..100', () => {
    expect(sharpness(0, 0)).toBe(0);
    expect(sharpness(20, 0.5)).toBe(50);
    expect(sharpness(90, 1)).toBe(100);
  });
  it('единственный легальный ход не создаёт разрыва', () => {
    expect(lineGap({ winBefore: 70, winSecond: null })).toBe(0);
  });
});

describe('полная шкала', () => {
  const rare = { winSecond: 40, humanProbability: 0.03 };
  it('триллиант: единственный, редкий, в неопределённой позиции', () => {
    expect(classifyFull(facts(rare))).toBe('trilliant');
    expect(classifyFull(facts({ ...rare, humanProbability: 0.07, isSacrifice: true }))).toBe('trilliant');
    expect(classifyFull(facts({ ...rare, humanProbability: 0.07 }))).not.toBe('trilliant');
    expect(classifyFull(facts({ ...rare, winBefore: 95, winSecond: 60 }))).not.toBe('trilliant');
    expect(classifyFull(facts({ ...rare, winBefore: 14, winSecond: 1 }))).not.toBe('trilliant');
    expect(classifyFull(facts({ ...rare, deltaW: 2.1, isEngineBest: false }))).not.toBe('trilliant');
  });
  it('блестящий: верная жертва или трудный тихий ход', () => {
    expect(classifyFull(facts({ isSacrifice: true }))).toBe('brilliant');
    expect(classifyFull(facts({ isSacrifice: true, winAfter: 40 }))).toBe('best');
    expect(classifyFull(facts({ winSecond: 51, humanProbability: 0.1 }))).toBe('brilliant');
    expect(classifyFull(facts({ winSecond: null, isSacrifice: true }))).toBe('best');
  });
  it('без Maia остаются категории, которым хватает движка', () => {
    const noMaia = { humanProbability: null };
    expect(classifyFull(facts({ ...noMaia, isSacrifice: true }))).toBe('brilliant');
    expect(classifyFull(facts({ ...noMaia, winSecond: 30, punishesError: true }))).toBe('great');
    expect(classifyFull(facts({ ...noMaia, winSecond: 51 }))).toBe('best');
  });
  it('замечательный: наказывает ошибку, спасает или трудно защищается', () => {
    expect(classifyFull(facts({ winSecond: 45, punishesError: true }))).toBe('great');
    expect(classifyFull(facts({ winSecond: 35 }))).toBe('great');
    expect(classifyFull(facts({ winBefore: 30, winSecond: 10, humanProbability: 0.18 }))).toBe('great');
    expect(classifyFull(facts({ winSecond: 35, isRecapture: true }))).toBe('best');
    expect(classifyFull(facts({ winSecond: 35, humanProbability: 0.9 }))).toBe('best');
  });
  it('авантюрный: небольшая уступка, но сопернику намного труднее', () => {
    const risky = { isEngineBest: false, deltaW: 7 };
    expect(classifyFull(facts({ ...risky, trickGain: 0.15 }))).toBe('tricky');
    expect(classifyFull(facts({ ...risky, trickGain: 0.14 }))).toBe('inaccuracy');
    expect(classifyFull(facts({ ...risky, deltaW: 11, trickGain: 0.5 }))).toBe('inaccuracy');
  });
  it('теория важнее остальных категорий', () => {
    expect(classifyFull(facts({ ...rare, inBook: true }))).toBe('book');
  });
});

describe('рейтинг*', () => {
  it('ожидаемая точность не меняет рейтинг, лучшая повышает', () => {
    expect(gameElo(1400, expectedAccuracy(1400), 40)).toBe(1400);
    expect(gameElo(1400, expectedAccuracy(1400) + 10, 40)).toBe(1620);
    expect(gameElo(1400, expectedAccuracy(1400) + 10, 6)).toBe(1510);
  });
  it('держится в пределах 400..2900', () => {
    expect(gameElo(600, 0, 40)).toBe(400);
    expect(gameElo(2800, 100, 40)).toBe(2900);
  });
  it('вклад хода: редкая находка в острой позиции против зевка', () => {
    expect(moveRatingDelta(100, 35, 100)).toBe(130);
    expect(moveRatingDelta(10, 70, 40)).toBe(-66);
    expect(Object.is(moveRatingDelta(99.9, 100, 0), 0)).toBe(true);
  });
});
