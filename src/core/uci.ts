/** Разбор вывода движка по протоколу UCI. */

export interface UciLine {
  depth: number;
  multipv: number;
  cp: number | null;
  mate: number | null;
  pv: string[];
}

export function parseInfoLine(line: string): UciLine | null {
  // Границы окна поиска (lowerbound/upperbound) не являются готовой оценкой.
  if (!line.startsWith('info ') || /\b(lower|upper)bound\b/.test(line)) return null;
  const depth = line.match(/\bdepth (\d+)/);
  const score = line.match(/\bscore (cp|mate) (-?\d+)/);
  const pv = line.match(/ pv (.+)$/);
  if (!depth || !score || !pv) return null;
  const value = Number(score[2]);
  return {
    depth: Number(depth[1]),
    multipv: Number(line.match(/\bmultipv (\d+)/)?.[1] ?? 1),
    cp: score[1] === 'cp' ? value : null,
    mate: score[1] === 'mate' ? value : null,
    pv: pv[1]!.trim().split(/\s+/),
  };
}

/**
 * Собирает линии MultiPV по глубинам. Если поиск прерван по времени, на последней глубине
 * готова лишь часть линий, поэтому берётся самая глубокая полностью посчитанная итерация.
 */
export class LineCollector {
  private readonly byDepth = new Map<number, Map<number, UciLine>>();

  add(line: UciLine): void {
    const lines = this.byDepth.get(line.depth) ?? new Map<number, UciLine>();
    lines.set(line.multipv, line);
    this.byDepth.set(line.depth, lines);
  }

  result(): UciLine[] {
    const expected = Math.max(0, ...[...this.byDepth.values()].map((lines) => lines.size));
    const depth = Math.max(
      ...[...this.byDepth].filter(([, lines]) => lines.size === expected).map(([d]) => d),
    );
    return [...(this.byDepth.get(depth)?.values() ?? [])].sort((a, b) => a.multipv - b.multipv);
  }
}
