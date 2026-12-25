import { describe, expect, it } from 'vitest';
import {
  classifyMove,
  gameAccuracy,
  moveAccuracy,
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
