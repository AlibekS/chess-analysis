/**
 * Вход и выход Maia-3 (Chessformer). Сеть всегда видит доску глазами ходящей стороны:
 * при ходе чёрных доска отражается по горизонталям, а цвета меняются местами.
 */
export const HISTORY = 8;
const SQUARES = 64;
const PIECES = 12;
export const TOKENS_PER_POSITION = SQUARES * HISTORY * PIECES;
export const MOVE_LOGITS = 4352;

const PIECE_ORDER = 'pnbrqk';

function writeBoard(fen: string, slot: number, out: Float32Array): void {
  const [placement, turn] = fen.split(' ');
  const black = turn === 'b';
  placement!.split('/').forEach((row, index) => {
    const rank = black ? index : 7 - index;
    let file = 0;
    for (const symbol of row) {
      if (symbol >= '1' && symbol <= '8') {
        file += Number(symbol);
        continue;
      }
      const lower = symbol.toLowerCase();
      const isBlackPiece = symbol === lower;
      const channel = PIECE_ORDER.indexOf(lower) + (isBlackPiece === black ? 0 : 6);
      out[(rank * 8 + file) * HISTORY * PIECES + slot * PIECES + channel] = 1;
      file += 1;
    }
  });
}

/** @param fens позиции от старой к новой, текущая последней; недостающая история дополняется первой */
export function encodePosition(fens: string[], out: Float32Array): void {
  const recent = fens.slice(-HISTORY);
  const padding = HISTORY - recent.length;
  for (let slot = 0; slot < HISTORY; slot += 1) {
    writeBoard(recent[Math.max(0, slot - padding)]!, slot, out);
  }
}

/** Номер хода в словаре сети: поле-поле, затем отдельный блок превращений. */
export function moveIndex(uci: string, turn: 'w' | 'b'): number {
  const file = (at: number) => uci.charCodeAt(at) - 97;
  const rank = (at: number) => (turn === 'w' ? Number(uci[at]) - 1 : 8 - Number(uci[at]));
  if (uci.length > 4) return 4096 + 32 * file(0) + 4 * file(2) + 'qrbn'.indexOf(uci[4]!);
  return (rank(1) * 8 + file(0)) * SQUARES + rank(3) * 8 + file(2);
}

/** Softmax только по легальным ходам. */
export function legalProbabilities(logits: Float32Array, indices: number[]): number[] {
  const values = indices.map((index) => logits[index]!);
  const max = Math.max(...values);
  const weights = values.map((value) => Math.exp(value - max));
  const sum = weights.reduce((total, weight) => total + weight, 0);
  return weights.map((weight) => weight / sum);
}
