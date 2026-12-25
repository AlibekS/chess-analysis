import 'fake-indexeddb/auto';
import { createHash } from 'node:crypto';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadBinary } from '../src/core/binaryLoader';
import { gameFromPgn } from '../src/core/game';
import { analyzeGame, type PositionEngine } from '../src/core/gameAnalyzer';
import { engineCount } from '../src/core/session';
import { LineCollector, parseInfoLine, type UciLine } from '../src/core/uci';
import { describeMove, formatClock, formatEval } from '../src/ui/format';

afterEach(() => vi.unstubAllGlobals());

describe('протокол UCI', () => {
  it('разбирает оценку, мат и вариант', () => {
    expect(
      parseInfoLine('info depth 14 seldepth 23 multipv 2 score cp -36 nodes 25 nps 5 time 4 pv d2d4 e5d4'),
    ).toEqual({ depth: 14, multipv: 2, cp: -36, mate: null, pv: ['d2d4', 'e5d4'] });
    expect(parseInfoLine('info depth 5 score mate -2 pv h2h1')).toMatchObject({ multipv: 1, mate: -2 });
  });
  it('пропускает служебные строки и неточные границы', () => {
    expect(parseInfoLine('info depth 9 currmove e2e4 currmovenumber 1')).toBeNull();
    expect(parseInfoLine('info depth 9 multipv 1 score cp 20 lowerbound pv e2e4')).toBeNull();
    expect(parseInfoLine('bestmove e2e4')).toBeNull();
  });
  it('при остановке по времени берёт последнюю полную глубину', () => {
    const collector = new LineCollector();
    const line = (depth: number, multipv: number, move: string): UciLine => ({
      depth, multipv, cp: 0, mate: null, pv: [move],
    });
    collector.add(line(10, 2, 'd2d4'));
    collector.add(line(10, 1, 'e2e4'));
    collector.add(line(11, 1, 'd2d4'));
    expect(collector.result().map((l) => l.pv[0])).toEqual(['e2e4', 'd2d4']);
    expect(new LineCollector().result()).toEqual([]);
  });
});

describe('загрузка бинарников', () => {
  const body = new TextEncoder().encode('движок').buffer as ArrayBuffer;
  const file = (urls: string[], salt = '') => ({
    name: 'engine.wasm',
    size: body.byteLength,
    sha256: createHash('sha256').update(Buffer.from(body)).digest('hex') + salt,
    urls,
  });

  it('скачивает один раз, затем берёт из IndexedDB; при сбое идёт на зеркало', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(new Response(body.slice(0)));
    vi.stubGlobal('fetch', fetchMock);
    const binary = file(['https://a.test/x', 'https://b.test/x']);
    expect(new Uint8Array(await loadBinary(binary))).toEqual(new Uint8Array(body));
    expect(new Uint8Array(await loadBinary(binary))).toEqual(new Uint8Array(body));
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
  it('не принимает файл с чужой контрольной суммой', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response(body.slice(0))));
    await expect(loadBinary(file(['https://a.test/x'], '0'))).rejects.toThrow(
      'контрольная сумма не совпала',
    );
  });
});

describe('анализ партии', () => {
  /** Подставной движок: оценка зависит только от номера позиции. */
  const engine = (script: Record<number, Omit<UciLine, 'depth' | 'multipv'>>): PositionEngine => ({
    analyse: async ({ movesUci }) => [{ depth: 1, multipv: 1, ...script[movesUci.length]! }],
  });
  const run = (engines: PositionEngine[]) =>
    analyzeGame(gameFromPgn('1. f3 e5 2. g4 Qh4# 0-1'), engines, {
      profile: 'fast',
      signal: new AbortController().signal,
    });
  const script = {
    0: { cp: 30, mate: null, pv: ['e2e4', 'e7e5'] },
    1: { cp: 60, mate: null, pv: ['e7e5'] },
    2: { cp: -70, mate: null, pv: ['b1c3'] },
    3: { cp: null, mate: 1, pv: ['d8h4'] },
  };

  it('приводит оценки к стороне, сделавшей ход', async () => {
    const { moves, accuracy } = await run([engine(script)]);
    const [f3, e5, g4, mate] = moves;
    expect(f3).toMatchObject({ bestSan: 'e4', badge: 'inaccuracy' });
    expect(f3!.evalAfter.scoreCp).toBe(-60);
    expect(f3!.linesBefore[0]!.pvSan).toEqual(['e4', 'e5']);
    expect(e5).toMatchObject({ badge: 'best', winLossPct: 0 });
    expect(g4).toMatchObject({ badge: 'blunder', isKeyMoment: true });
    expect(g4!.evalAfter).toMatchObject({ mateIn: -1, winPct: 0 });
    expect(mate).toMatchObject({ badge: 'best' });
    expect(mate!.evalAfter).toMatchObject({ mateIn: 0, winPct: 100 });
    expect(accuracy.white!).toBeLessThan(accuracy.black!);
  });

  it('несколько движков дают тот же результат, что и один', async () => {
    const one = await run([engine(script)]);
    const three = await run([engine(script), engine(script), engine(script)]);
    expect(three).toEqual(one);
  });

  it('пересчитывает глубже позицию, оценку которой опроверг следующий ход', async () => {
    const calls: [number, number][] = [];
    const shallow = {
      ...script,
      // На малой глубине движок считает 2. g4 лучшим ходом и не видит мата.
      2: { cp: 0, mate: null, pv: ['g2g4'] },
    };
    const { moves } = await run([
      {
        analyse: async ({ movesUci, depth }) => {
          calls.push([movesUci.length, depth]);
          const source = depth > 14 ? script : shallow;
          return [{ depth, multipv: 1, ...source[movesUci.length as 0]! }];
        },
      },
    ]);
    expect(calls.filter(([, depth]) => depth > 14)).toEqual([[2, 18]]);
    expect(moves[2]).toMatchObject({ bestSan: 'Nc3', badge: 'blunder' });
    expect(moves[1]!.evalAfter.scoreCp).toBe(70);
  });

  it('показывает оценку со стороны белых и называет сильнейший ход', async () => {
    const { moves } = await run([engine(script)]);
    expect(moves.map((m) => formatEval(m.evalAfter, m.color))).toEqual(['−0,6', '−0,7', '−М1', '0-1']);
    expect(describeMove(moves[0]!)).toBe('Неточность. Сильнее было e4 (+0,3).');
    expect(describeMove(moves[3]!)).toBe('Мат! Партия завершена.');
  });
});

describe('вспомогательное', () => {
  it('часы: доли секунды видны в цейтноте', () => {
    expect(formatClock(0.4)).toBe('0:00,4');
    expect(formatClock(101)).toBe('1:41');
    expect(formatClock(3725)).toBe('1:02:05');
  });
  it('число движков ограничено ядрами и длиной партии', () => {
    expect(engineCount(1, 80)).toBe(1);
    expect(engineCount(4, 80)).toBe(4);
    expect(engineCount(32, 80)).toBe(6);
    expect(engineCount(32, 5)).toBe(2);
  });
});
