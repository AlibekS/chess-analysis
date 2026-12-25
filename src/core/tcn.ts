/**
 * TCN: компактная запись ходов Chess.com (два символа на полуход).
 * Символ с индексом 0..63 задаёт поле (a1 = 0, h8 = 63), индексы 64..75 во второй
 * позиции задают превращение: фигура и направление (взятие влево, прямо, взятие вправо).
 */
const ALPHABET =
  'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?{~}(^)[_]@#$,./&-*++=';
const PROMOTIONS = 'qnrb';

const square = (index: number) => 'abcdefgh'[index % 8]! + (Math.floor(index / 8) + 1);

export function decodeTcn(tcn: string): string[] {
  if (tcn.length % 2 !== 0) throw new Error('Повреждённая запись ходов Chess.com');
  const moves: string[] = [];
  for (let i = 0; i < tcn.length; i += 2) {
    const from = ALPHABET.indexOf(tcn[i]!);
    let to = ALPHABET.indexOf(tcn[i + 1]!);
    if (from < 0 || from > 63 || to < 0 || to > 75) {
      throw new Error('Неподдерживаемая запись ходов Chess.com');
    }
    let promotion = '';
    if (to > 63) {
      promotion = PROMOTIONS[Math.floor((to - 64) / 3)]!;
      to = from + (from < 16 ? -8 : 8) + ((to - 1) % 3) - 1;
    }
    moves.push(square(from) + square(to) + promotion);
  }
  return moves;
}
