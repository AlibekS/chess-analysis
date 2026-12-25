import { Chess, DEFAULT_POSITION } from 'chess.js';
import type { GameMove, GameRecord, GameResult } from './types';

export class GameParseError extends Error {
  override name = 'GameParseError';
}

export class UnsupportedVariantError extends GameParseError {}

const RESULTS: readonly string[] = ['1-0', '0-1', '1/2-1/2'];

export function normalizeResult(raw: string | null | undefined): GameResult {
  const text = (raw ?? '').trim().replace(/\s/g, '').replace(/[–—]/g, '-');
  if (text === '½-½') return '1/2-1/2';
  return RESULTS.includes(text) ? (text as GameResult) : '*';
}

export function parseRating(raw: string | null | undefined): number | null {
  const digits = (raw ?? '').match(/\d{2,4}/)?.[0];
  return digits ? Number(digits) : null;
}

function parseClock(comment: string | undefined): number | null {
  const m = comment?.match(/\[%clk\s+(\d+):(\d+):(\d+(?:\.\d+)?)\]/);
  return m ? Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]) : null;
}

const clockComment = (seconds: number) => {
  const pad = (value: number) => String(value).padStart(2, '0');
  // Округление до десятых раньше деления на минуты: иначе 59,96 превращалось бы в 59.
  const tenths = Math.round(seconds * 10);
  const whole = Math.floor(tenths / 10);
  const time = `${Math.floor(whole / 3600)}:${pad(Math.floor(whole / 60) % 60)}:${pad(whole % 60)}`;
  return `[%clk ${time}${tenths % 10 ? `.${tenths % 10}` : ''}]`;
};

function parseDate(headers: Record<string, string>): string | null {
  const match = (headers.UTCDate ?? headers.Date ?? '').match(/^(\d{4})[.-](\d{2})[.-](\d{2})$/);
  return match ? `${match[1]}-${match[2]}-${match[3]}` : null;
}

function assertStandardChess(variant: string | undefined): void {
  if (variant && !/^(standard|chess|from position)$/i.test(variant.trim())) {
    throw new UnsupportedVariantError(
      `Вариант «${variant}» не поддерживается: анализируются только классические шахматы.`,
    );
  }
}

function toRecord(chess: Chess, source: GameRecord['source']): GameRecord {
  const headers = chess.getHeaders();
  const comments = new Map(chess.getComments().map((c) => [c.fen, c.comment]));
  const history = chess.history({ verbose: true });
  if (history.length === 0) throw new GameParseError('В партии нет ни одного хода.');

  const moves: GameMove[] = history.map((move, i) => ({
    ply: i + 1,
    color: move.color,
    uci: move.lan,
    san: move.san,
    fenBefore: move.before,
    fenAfter: move.after,
    clockSec: parseClock(comments.get(move.after)),
  }));

  const name = (value: string | undefined, fallback: string) =>
    value && value !== '?' ? value : fallback;
  return {
    source,
    pgn: chess.pgn(),
    white: { name: name(headers.White, 'Белые'), rating: parseRating(headers.WhiteElo) },
    black: { name: name(headers.Black, 'Чёрные'), rating: parseRating(headers.BlackElo) },
    result: normalizeResult(headers.Result),
    timeControl: headers.TimeControl && headers.TimeControl !== '?' ? headers.TimeControl : null,
    date: parseDate(headers),
    initialFen: moves[0]!.fenBefore,
    moves,
  };
}

export function gameFromPgn(pgn: string, source: GameRecord['source'] = 'pgn'): GameRecord {
  const text = pgn.trim();
  if (!text) throw new GameParseError('Вставьте PGN партии.');
  assertStandardChess(text.match(/\[Variant\s+"([^"]*)"\]/i)?.[1]);
  const chess = new Chess();
  try {
    chess.loadPgn(text);
  } catch {
    throw new GameParseError('Не удалось прочитать PGN: проверьте, что запись скопирована целиком.');
  }
  return toRecord(chess, source);
}

/** Дописывает в PGN недостающие заголовки, чтобы партия не теряла игроков при передаче. */
export function completeHeaders(
  game: GameRecord,
  headers: Record<string, string | number | null>,
): GameRecord {
  const chess = new Chess();
  chess.loadPgn(game.pgn);
  const known = chess.getHeaders();
  for (const [key, value] of Object.entries(headers)) {
    const isMissing = !known[key] || known[key] === '?' || known[key] === '*';
    if (isMissing && value !== null && value !== '') chess.setHeader(key, String(value));
  }
  return toRecord(chess, game.source);
}

export interface MoveListInput {
  source: GameRecord['source'];
  /** Ходы в SAN или UCI. */
  moves: string[];
  headers: Record<string, string | number | null | undefined>;
  clocksSec?: (number | null)[] | null;
}

const UCI = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/;

export function gameFromMoves({ source, moves, headers, clocksSec }: MoveListInput): GameRecord {
  assertStandardChess(headers.Variant ? String(headers.Variant) : undefined);
  const fen = headers.FEN ? String(headers.FEN) : DEFAULT_POSITION;
  let chess: Chess;
  try {
    chess = new Chess(fen);
    moves.forEach((move, i) => {
      const uci = move.match(UCI);
      chess.move(uci ? { from: uci[1]!, to: uci[2]!, promotion: uci[3] } : move);
      // Часы хранятся в самом PGN, поэтому переживают историю, экспорт и передачу на сайт.
      const clock = clocksSec?.[i];
      if (clock !== null && clock !== undefined) chess.setComment(clockComment(clock));
    });
  } catch {
    throw new GameParseError('Список ходов на странице прочитан не полностью.');
  }
  for (const [key, value] of Object.entries(headers)) {
    if (value !== null && value !== undefined && value !== '' && key !== 'FEN' && key !== 'SetUp') {
      chess.setHeader(key, String(value));
    }
  }
  return toRecord(chess, source);
}
