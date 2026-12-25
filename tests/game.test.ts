import { Chess } from 'chess.js';
import { describe, expect, it } from 'vitest';
import { parseCallback } from '../src/adapters/chesscomApi';
import { gameFromMoveList, showPlyOnBoard } from '../src/adapters/chesscomDom';
import { gameFromMoves, gameFromPgn, UnsupportedVariantError } from '../src/core/game';
import { decodeTcn } from '../src/core/tcn';

describe('PGN', () => {
  it('читает игроков, рейтинги, результат и доли секунды на часах', () => {
    const game = gameFromPgn(`[White "luiscifer1"]
[Black "Atallum"]
[Result "0-1"]
[WhiteElo "1390"]
[BlackElo "1393"]
[TimeControl "300"]

1. f3 {[%clk 0:04:59.1]} 1... e5 {[%clk 0:04:58]} 2. g4 {[%clk 0:01:41]} 2... Qh4# {[%clk 0:00:00.4]} 0-1`);
    expect(game.white).toEqual({ name: 'luiscifer1', rating: 1390 });
    expect(game.black).toEqual({ name: 'Atallum', rating: 1393 });
    expect(game.result).toBe('0-1');
    expect(game.moves.map((m) => m.uci)).toEqual(['f2f3', 'e7e5', 'g2g4', 'd8h4']);
    expect(game.moves.map((m) => m.clockSec)).toEqual([299.1, 298, 101, 0.4]);
  });
  it('принимает голый список ходов', () => {
    const game = gameFromPgn('1. e4 e5 2. Nf3');
    expect(game.moves).toHaveLength(3);
    expect(game.white.name).toBe('Белые');
    expect(game.result).toBe('*');
  });
  it('понимает партию из заданной позиции', () => {
    const game = gameFromPgn(
      '[SetUp "1"]\n[FEN "4k3/8/8/8/8/8/4P3/4K3 b - - 0 30"]\n\n30... Kd7 31. e4 *',
    );
    expect(game.initialFen).toBe('4k3/8/8/8/8/8/4P3/4K3 b - - 0 30');
    expect(game.moves[0]!.color).toBe('b');
  });
  it('объясняет ошибки по-русски', () => {
    expect(() => gameFromPgn('  ')).toThrow('Вставьте PGN');
    expect(() => gameFromPgn('1. e4 e5 2. Ke4')).toThrow('Не удалось прочитать PGN');
    expect(() => gameFromPgn('[Variant "Chess960"]\n\n1. e4 *')).toThrow(UnsupportedVariantError);
  });
});

describe('TCN', () => {
  // Обратное кодирование по описанию формата: так проверяются все виды ходов.
  const alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!?{~}(^)[_]@#$,./&-*++=';
  const index = (sq: string) => 'abcdefgh'.indexOf(sq[0]!) + (Number(sq[1]) - 1) * 8;
  const encode = (uci: string) => {
    const from = index(uci.slice(0, 2));
    const to = index(uci.slice(2, 4));
    if (!uci[4]) return alphabet[from]! + alphabet[to]!;
    const direction = (to % 8) - (from % 8) + 1;
    return alphabet[from]! + alphabet[64 + 'qnrb'.indexOf(uci[4]) * 3 + direction]!;
  };

  it('известный пример: 1. e4 e5', () => {
    expect(decodeTcn('mC0K')).toEqual(['e2e4', 'e7e5']);
  });
  it('превращения обеих сторон: прямо и со взятием', () => {
    const moves = ['a7a8q', 'b7c8n', 'h7g8r', 'a2b1b', 'h2h1q', 'g2f1n', 'e1g1'];
    expect(decodeTcn(moves.map(encode).join(''))).toEqual(moves);
  });
  it('отвергает повреждённые данные', () => {
    expect(() => decodeTcn('mC0')).toThrow();
    expect(() => decodeTcn('m ')).toThrow();
  });
});

describe('ответ Chess.com', () => {
  it('даёт полную партию с часами', () => {
    const data = parseCallback({
      game: {
        isFinished: true,
        type: 'chess',
        moveList: 'mC0K',
        moveTimestamps: '2991,4',
        pgnHeaders: { White: 'A', Black: 'B', Result: '1-0', WhiteElo: 1500, BlackElo: 1400 },
      },
    })!;
    const game = gameFromMoves({
      source: 'chesscom-api',
      moves: decodeTcn(data.moveListTcn),
      headers: data.headers,
      clocksSec: data.clocksSec,
    });
    expect(data.finished).toBe(true);
    expect(game.white).toEqual({ name: 'A', rating: 1500 });
    expect(game.moves.map((m) => m.clockSec)).toEqual([299.1, 0.4]);
  });
  it('незнакомый ответ не выдаётся за партию', () => {
    expect(parseCallback(null)).toBeNull();
    expect(parseCallback({ game: {} })).toBeNull();
  });
  it('без флага завершения смотрит на результат', () => {
    const game = { moveList: '', pgnHeaders: { Result: '*' } };
    expect(parseCallback({ game })!.finished).toBe(false);
  });
});

describe('список ходов на странице', () => {
  const ply = (san: string) => {
    const figurine = san.match(/^[KQRBN]/)?.[0];
    const icon = figurine ? `<span class="icon-font-chess" data-figurine="${figurine}"></span>` : '';
    return `<div class="node main-line-ply"><span class="node-highlight-content"> ${icon}${san.replace(/^[KQRBN]/, '')} </span></div>`;
  };
  const player = (side: string, name: string, rating: number) =>
    `<div class="player-component player-${side}"><a class="user-username-component">${name}</a><span class="user-tagline-rating">(${rating})</span></div>`;
  const page = (flipped: boolean) => `
    ${player('top', 'Верхний', 1390)}
    <wc-chess-board class="board ${flipped ? 'flipped' : ''}"></wc-chess-board>
    ${player('bottom', 'Нижний', 1393)}
    <wc-simple-move-list>
      ${['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#'].map(ply).join('')}
      <div class="result-row"><span class="game-result">1-0</span></div>
    </wc-simple-move-list>`;

  it('собирает SAN из фигурок и учитывает переворот доски', () => {
    document.body.innerHTML = page(true);
    const game = gameFromMoveList(document)!;
    expect(game.moves.at(-1)!.san).toBe('Qxf7#');
    expect(game.white).toEqual({ name: 'Верхний', rating: 1390 });
    expect(game.black.name).toBe('Нижний');
    expect(game.result).toBe('1-0');
    expect(new Chess(game.moves.at(-1)!.fenAfter).isCheckmate()).toBe(true);

    document.body.innerHTML = page(false);
    expect(gameFromMoveList(document)!.white.name).toBe('Нижний');
  });
  it('показывает ход на доске нажатием в списке страницы, но только в той же партии', () => {
    document.body.innerHTML = page(false);
    const clicked: string[] = [];
    document.querySelector('wc-simple-move-list')!.addEventListener('click', (event) => {
      clicked.push((event.target as Element).closest('.main-line-ply')!.textContent!.trim());
    });
    expect(showPlyOnBoard(2, 7)).toBe(true);
    expect(clicked).toEqual(['e5']);
    expect(showPlyOnBoard(2, 40)).toBe(false);
    expect(clicked).toHaveLength(1);
  });
  it('без списка ходов возвращает null', () => {
    document.body.innerHTML = '<p>пусто</p>';
    expect(gameFromMoveList(document)).toBeNull();
  });
});
