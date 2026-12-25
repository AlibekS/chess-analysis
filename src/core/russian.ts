import type { PieceSymbol } from 'chess.js';
import type { PieceRef } from './board';

/** Русская грамматика и произношение шахматных терминов. */

type Case = 'nom' | 'gen' | 'acc' | 'ins';

const PIECES: Record<PieceSymbol, Record<Case, string> & { feminine: boolean }> = {
  k: { nom: 'король', gen: 'короля', acc: 'короля', ins: 'королём', feminine: false },
  q: { nom: 'ферзь', gen: 'ферзя', acc: 'ферзя', ins: 'ферзём', feminine: false },
  r: { nom: 'ладья', gen: 'ладьи', acc: 'ладью', ins: 'ладьёй', feminine: true },
  b: { nom: 'слон', gen: 'слона', acc: 'слона', ins: 'слоном', feminine: false },
  n: { nom: 'конь', gen: 'коня', acc: 'коня', ins: 'конём', feminine: false },
  p: { nom: 'пешка', gen: 'пешки', acc: 'пешку', ins: 'пешкой', feminine: true },
};

export const pieceName = (type: PieceSymbol, form: Case) => PIECES[type][form];
export const isFeminine = (type: PieceSymbol) => PIECES[type].feminine;

/** «коня f6», «ладью a8». */
export const pieceAt = (piece: PieceRef, form: Case) => `${PIECES[piece.type][form]} ${piece.square}`;

/** «ферзь d8, ладья a8 и конь c6». */
export function joinAnd(items: string[]): string {
  if (items.length < 2) return items[0] ?? '';
  return `${items.slice(0, -1).join(', ')} и ${items.at(-1)}`;
}

export function plural(count: number, one: string, few: string, many: string): string {
  const tens = Math.abs(count) % 100;
  const units = tens % 10;
  if (tens > 10 && tens < 20) return many;
  if (units === 1) return one;
  return units >= 2 && units <= 4 ? few : many;
}

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

const LETTERS: Record<string, string> = {
  a: 'а', b: 'бэ', c: 'цэ', d: 'дэ', e: 'е', f: 'эф', g: 'жэ', h: 'аш',
};
const spokenSquare = (square: string) => `${LETTERS[square[0]!]} ${square[1]}`;

const SAN =
  /(?<![\p{L}\d])(?:(O-O-O|O-O)|([KQRBN])?([a-h])?([1-8])?(x)?([a-h][1-8])(?:=([QRBN]))?)([+#])?(?![\p{L}\d])/gu;

/** Текст для озвучки: ходы превращаются в слова, оценки в скобках и номера ходов убираются. */
export function toSpeech(text: string): string {
  return text
    .replace(/\s*\([+−]?(?:М?\d+(?:,\d+)?|[01]-[01])\)/g, '')
    .replace(/(?<!\p{L})\d+(?:\.|…)\s*(?=[KQRBNOa-h])/gu, '')
    .replace(SAN, (_all, castle, piece, file, rank, takes, square, promotion, mark) => {
      const ending = mark === '#' ? ', мат' : mark === '+' ? ', шах' : '';
      if (castle) return (castle === 'O-O' ? 'короткая рокировка' : 'длинная рокировка') + ending;
      const words = [
        piece && PIECES[(piece as string).toLowerCase() as PieceSymbol].nom,
        file && LETTERS[file as string],
        rank,
        takes && 'бьёт',
        spokenSquare(square as string),
        promotion && PIECES[(promotion as string).toLowerCase() as PieceSymbol].nom,
      ];
      return words.filter(Boolean).join(' ') + ending;
    })
    .replace(/«([a-h])»/g, (_all, file: string) => LETTERS[file]!)
    .replace(/\*/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
