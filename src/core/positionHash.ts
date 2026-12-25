/** Короткий хеш позиции (расстановка, очередь хода, рокировки, взятие на проходе) из FEN chess.js. */
export function positionHash(fen: string): string {
  const key = fen.split(' ', 4).join(' ');
  let hash = 0x811c9dc5;
  for (let i = 0; i < key.length; i += 1) {
    hash = Math.imul(hash ^ key.charCodeAt(i), 0x01000193);
  }
  return (hash >>> 0).toString(36);
}
