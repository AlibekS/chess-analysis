import { Chess } from 'chess.js';
import { Board, opposite, VALUE, type PieceRef } from './board';
import type { EngineMoveAnalysis } from './types';

/** Минимальный итог: фигура за две пешки, качество за пешку. Пешечные гамбиты жертвой не считаются. */
const SACRIFICE_VALUE = 1;

/** Сколько своих ходов варианта проверяем, пока каждый из них шах и соперник не свободен. */
const FORCED_MOVES = 3;

export interface SacrificeInput {
  fenBefore: string;
  fenAfter: string;
  /** Главная линия после хода (UCI или SAN). */
  line: string[];
}

export interface Offer {
  piece: PieceRef;
  /** Сколько материала отдано с учётом взятого этим же ходом. */
  net: number;
}

const toMove = (move: string) =>
  /^[a-h][1-8][a-h][1-8][qrbn]?$/.test(move)
    ? { from: move.slice(0, 2), to: move.slice(2, 4), promotion: move[4] }
    : move;

/**
 * Ищет настоящую жертву: после хода соперник может выиграть фигуру (размен считается с учётом
 * связок и рентгена), и главная линия не возвращает материал сразу. Промежуточные шахи не в счёт:
 * если отыгрыш идёт форсированно с шахом, это комбинация с разменом, а не жертва.
 */
export function findSacrifice({ fenBefore, fenAfter, line }: SacrificeInput): Offer | null {
  const chess = new Chess(fenAfter);
  const foe = chess.turn();
  const me = opposite(foe);
  const board = Board.fromFen(fenAfter);
  const before = Board.fromFen(fenBefore).material(me);
  const gained = board.material(me) - before;

  let offer: Offer | null = null;
  for (const reply of chess.moves({ verbose: true })) {
    if (!reply.captured || reply.captured === 'p') continue;
    const net = board.exchange(reply.to, foe) - gained;
    if (net >= SACRIFICE_VALUE && net > (offer?.net ?? 0)) {
      offer = { piece: { type: reply.captured, square: reply.to }, net };
    }
  }
  if (!offer) return null;

  try {
    for (let i = 0; i < FORCED_MOVES * 2; i += 2) {
      const reply = line[i];
      const answer = line[i + 1];
      if (!reply || !answer) return offer;
      const taken = chess.move(toMove(reply));
      // Жертва отклонена: фигура осталась под боем, а соперник занялся другим.
      const isAccepted =
        taken.captured && (taken.to === offer.piece.square || VALUE[taken.captured] >= 3);
      if (i === 0 && !isAccepted) return offer;
      chess.move(toMove(answer));
      if (chess.isCheckmate()) return offer;
      if (Board.fromFen(chess.fen()).material(me) - before > -SACRIFICE_VALUE) return null;
      if (!chess.isCheck()) return offer;
    }
  } catch {
    // Линия оборвана или не относится к позиции: верим доске.
  }
  return offer;
}

export function isTrueSacrifice(
  move: Pick<EngineMoveAnalysis, 'fenBefore' | 'fenAfter' | 'evalAfter'>,
): boolean {
  return findSacrifice({ ...move, line: move.evalAfter.pvSan }) !== null;
}
