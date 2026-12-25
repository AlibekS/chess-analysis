import { Chess, type Color, type PieceSymbol, type Square } from 'chess.js';
import type { EngineMoveAnalysis } from './types';

export const PIECE_VALUE: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };

const other = (color: Color): Color => (color === 'w' ? 'b' : 'w');

/**
 * Статический размен на поле (SEE): сколько материала выигрывает сторона, начиная взятие
 * фигурой from. Каждая сторона бьёт наименее ценной фигурой и может вовремя остановиться.
 */
export function staticExchange(fen: string, from: Square, target: Square): number {
  const board = new Chess(fen);
  let attacker = board.get(from);
  const victim = board.get(target);
  if (!attacker || !victim) return 0;

  const gains = [PIECE_VALUE[victim.type]];
  let square = from;
  while (attacker) {
    // Снятая фигура открывает линии для стоящих за ней дальнобойных.
    board.remove(square);
    const side = other(attacker.color);
    const next = board
      .attackers(target, side)
      .map((candidate) => ({ candidate, piece: board.get(candidate)! }))
      .sort((a, b) => PIECE_VALUE[a.piece.type] - PIECE_VALUE[b.piece.type])[0];
    if (!next) break;
    // Король не может взять защищённую фигуру.
    if (next.piece.type === 'k' && board.attackers(target, attacker.color).length > 0) break;
    gains.push(PIECE_VALUE[attacker.type] - gains.at(-1)!);
    attacker = next.piece;
    square = next.candidate;
  }
  for (let i = gains.length - 1; i > 0; i -= 1) {
    gains[i - 1] = -Math.max(-gains[i - 1]!, gains[i]!);
  }
  return gains[0]!;
}

function material(chess: Chess, color: Color): number {
  let sum = 0;
  for (const piece of chess.board().flat()) {
    if (piece && piece.type !== 'k') sum += PIECE_VALUE[piece.type] * (piece.color === color ? 1 : -1);
  }
  return sum;
}

/** Минимальный итог: фигура за две пешки, качество за пешку. Пешечные гамбиты жертвой не считаются. */
const SACRIFICE_VALUE = 1;

/**
 * Настоящая жертва: после хода соперник может выиграть материал взятием, и в главной линии
 * этот материал не отыгрывается следующим же ходом.
 */
export function isTrueSacrifice(
  move: Pick<EngineMoveAnalysis, 'color' | 'fenBefore' | 'fenAfter' | 'evalAfter'>,
): boolean {
  const before = material(new Chess(move.fenBefore), move.color);
  const after = new Chess(move.fenAfter);
  const gained = material(after, move.color) - before;
  const exposed = Math.max(
    0,
    ...after
      .moves({ verbose: true })
      .filter((reply) => reply.captured && reply.captured !== 'p')
      .map((reply) => staticExchange(move.fenAfter, reply.from, reply.to)),
  );
  if (gained - exposed > -SACRIFICE_VALUE) return false;

  const [reply, answer] = move.evalAfter.pvSan;
  if (!reply?.includes('x') || !answer) return true;
  after.move(reply);
  after.move(answer);
  return material(after, move.color) - before <= -SACRIFICE_VALUE;
}
