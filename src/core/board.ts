import type { Color, PieceSymbol } from 'chess.js';

/** Лёгкая доска для детектора мотивов: атаки, размены и связки без генерации всех ходов. */

export interface PieceRef {
  type: PieceSymbol;
  square: string;
}

export const VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };

export const opposite = (color: Color): Color => (color === 'w' ? 'b' : 'w');
export const fileOf = (square: string) => square.charCodeAt(0) - 97;
export const rankOf = (square: string) => Number(square[1]);
/** Горизонталь глазами стороны: 1 своя крайняя, 8 чужая. */
export const relativeRank = (square: string, color: Color) =>
  color === 'w' ? rankOf(square) : 9 - rankOf(square);
export const squareAt = (file: number, rank: number): string | null =>
  file >= 0 && file < 8 && rank >= 1 && rank <= 8 ? 'abcdefgh'[file]! + rank : null;
export const distance = (a: string, b: string) =>
  Math.max(Math.abs(fileOf(a) - fileOf(b)), Math.abs(rankOf(a) - rankOf(b)));

type Direction = readonly [number, number];
const STRAIGHT: Direction[] = [[1, 0], [-1, 0], [0, 1], [0, -1]];
const DIAGONAL: Direction[] = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
const KNIGHT: Direction[] = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]];
const SLIDES: Partial<Record<PieceSymbol, Direction[]>> = {
  b: DIAGONAL,
  r: STRAIGHT,
  q: [...STRAIGHT, ...DIAGONAL],
};

export interface Line {
  /** Дальнобойная фигура, первая и вторая фигуры на её линии. */
  slider: PieceRef;
  front: PieceRef;
  behind: PieceRef;
}

export class Board {
  private constructor(private readonly cells: Map<string, { type: PieceSymbol; color: Color }>) {}

  static fromFen(fen: string): Board {
    const cells = new Map<string, { type: PieceSymbol; color: Color }>();
    fen.split(' ')[0]!.split('/').forEach((row, index) => {
      let file = 0;
      for (const symbol of row) {
        if (/\d/.test(symbol)) {
          file += Number(symbol);
          continue;
        }
        const type = symbol.toLowerCase() as PieceSymbol;
        cells.set(squareAt(file, 8 - index)!, { type, color: symbol === type ? 'b' : 'w' });
        file += 1;
      }
    });
    return new Board(cells);
  }

  get(square: string) {
    return this.cells.get(square);
  }

  pieces(color: Color, type?: PieceSymbol): PieceRef[] {
    return [...this.cells]
      .filter(([, piece]) => piece.color === color && (!type || piece.type === type))
      .map(([square, piece]) => ({ type: piece.type, square }));
  }

  king(color: Color): string {
    return this.pieces(color, 'k')[0]!.square;
  }

  /** Поля, которые фигура бьёт (включая занятые своими: это защита). */
  attacks(square: string): string[] {
    const piece = this.cells.get(square);
    if (!piece) return [];
    const file = fileOf(square);
    const rank = rankOf(square);
    const step = (directions: Direction[]) =>
      directions.map(([df, dr]) => squareAt(file + df, rank + dr)).filter((s) => s !== null);
    if (piece.type === 'n') return step(KNIGHT);
    if (piece.type === 'k') return step([...STRAIGHT, ...DIAGONAL]);
    if (piece.type === 'p') {
      const forward = piece.color === 'w' ? 1 : -1;
      return step([[1, forward], [-1, forward]]);
    }
    return SLIDES[piece.type]!.flatMap((direction) => {
      const ray: string[] = [];
      for (const target of this.ray(square, direction)) {
        ray.push(target);
        if (this.cells.has(target)) break;
      }
      return ray;
    });
  }

  attackers(square: string, color: Color): PieceRef[] {
    return this.pieces(color).filter((piece) => this.attacks(piece.square).includes(square));
  }

  inCheck(color: Color): boolean {
    return this.attackers(this.king(color), opposite(color)).length > 0;
  }

  /** Новая доска, где фигура переставлена на поле (со взятием). */
  move(from: string, to: string): Board {
    const cells = new Map(this.cells);
    cells.set(to, cells.get(from)!);
    cells.delete(from);
    return new Board(cells);
  }

  /** Сколько материала сторона by выигрывает, начиная размен на поле. 0: взятия нет или оно невыгодно. */
  exchange(target: string, by: Color): number {
    const victim = this.cells.get(target);
    if (!victim || victim.color === by) return 0;
    const attackers = this.attackers(target, by).sort((a, b) => VALUE[a.type] - VALUE[b.type]);
    for (const attacker of attackers) {
      const next = this.move(attacker.square, target);
      // Связанная фигура бить не может, король не встаёт под шах.
      if (next.inCheck(by)) continue;
      return Math.max(0, VALUE[victim.type] - next.exchange(target, opposite(by)));
    }
    return 0;
  }

  /** Линии «дальнобойная фигура, чужая фигура, за ней ещё одна чужая»: основа связок и сквозных ударов. */
  lines(color: Color): Line[] {
    const result: Line[] = [];
    for (const slider of this.pieces(color)) {
      for (const direction of SLIDES[slider.type] ?? []) {
        const hit = [...this.ray(slider.square, direction)].filter((square) => this.cells.has(square));
        const [front, behind] = hit;
        if (!front || !behind) continue;
        const a = this.cells.get(front)!;
        const b = this.cells.get(behind)!;
        if (a.color === color || b.color === color) continue;
        result.push({
          slider,
          front: { type: a.type, square: front },
          behind: { type: b.type, square: behind },
        });
      }
    }
    return result;
  }

  /** Фигуры стороны, которые нельзя двигать из-за шаха своему королю. */
  pinned(color: Color): Line[] {
    return this.lines(opposite(color)).filter((line) => line.behind.type === 'k');
  }

  material(color: Color): number {
    const sum = (side: Color) =>
      this.pieces(side).reduce((total, p) => total + (p.type === 'k' ? 0 : VALUE[p.type]), 0);
    return sum(color) - sum(opposite(color));
  }

  /** Пешка без чужих пешек впереди на своей и соседних вертикалях. */
  isPassed(square: string, color: Color): boolean {
    return !this.pieces(opposite(color), 'p').some(
      (pawn) =>
        Math.abs(fileOf(pawn.square) - fileOf(square)) <= 1 &&
        relativeRank(pawn.square, color) > relativeRank(square, color),
    );
  }

  pawnFiles(color: Color): number[] {
    return this.pieces(color, 'p').map((pawn) => fileOf(pawn.square));
  }

  /** Свободен ли отрезок линии между полями. */
  isClear(from: string, to: string): boolean {
    const df = fileOf(to) - fileOf(from);
    const dr = rankOf(to) - rankOf(from);
    if (df !== 0 && dr !== 0 && Math.abs(df) !== Math.abs(dr)) return false;
    for (const square of this.ray(from, [Math.sign(df), Math.sign(dr)])) {
      if (square === to) return true;
      if (this.cells.has(square)) return false;
    }
    return false;
  }

  /** Эндшпиль: ферзей нет или у обеих сторон не больше одной фигуры помимо короля и пешек. */
  isEndgame(): boolean {
    const heavy = (color: Color) =>
      this.pieces(color).filter((p) => p.type !== 'k' && p.type !== 'p');
    const all = [...heavy('w'), ...heavy('b')];
    const points = all.reduce((sum, p) => sum + VALUE[p.type], 0);
    return all.some((p) => p.type === 'q') ? points <= 20 && all.length <= 2 : points <= 26;
  }

  private *ray(from: string, [df, dr]: Direction): Generator<string> {
    if (df === 0 && dr === 0) return;
    let file = fileOf(from) + df;
    let rank = rankOf(from) + dr;
    for (let square = squareAt(file, rank); square; square = squareAt(file, rank)) {
      yield square;
      file += df;
      rank += dr;
    }
  }
}
