import { gameFromPgn, normalizeResult } from '../core/game';
import type { GameRecord, GameResult, PlayerInfo } from '../core/types';

/** Поиск партий на Chess.com и Lichess по нику или ссылке. */

export interface FoundGame {
  id: string;
  pgn: string;
  white: PlayerInfo;
  black: PlayerInfo;
  result: GameResult;
  /** Время окончания, мс. */
  playedAt: number;
  speedRu: string;
}

export interface GamePage {
  games: FoundGame[];
  /** Загрузить более старые; null, если партии закончились. */
  more: (() => Promise<GamePage>) | null;
}

const PAGE_SIZE = 30;
const TIMEOUT_MS = 20_000;

const SPEEDS_RU: Record<string, string> = {
  bullet: 'пуля',
  ultraBullet: 'пуля',
  blitz: 'блиц',
  rapid: 'рапид',
  classical: 'классика',
  daily: 'заочная',
  correspondence: 'заочная',
};

async function get(url: string, site: string, headers: Record<string, string> = {}): Promise<Response> {
  let response: Response;
  try {
    response = await fetch(url, { headers, signal: AbortSignal.timeout(TIMEOUT_MS) });
  } catch {
    throw new Error(`${site} не отвечает. Проверьте интернет и попробуйте ещё раз.`);
  }
  if (response.status === 429) throw new Error(`${site} просит подождать: слишком много запросов. Попробуйте через минуту.`);
  return response;
}

const cleanNick = (nick: string) => {
  const value = nick.trim().replace(/^@/, '');
  if (!/^[\w-]{2,30}$/.test(value)) throw new Error('Укажите ник: латинские буквы, цифры, дефис или подчёркивание.');
  return value;
};

// --- Chess.com -------------------------------------------------------------------

interface ChessComEntry {
  url: string;
  pgn?: string;
  rules: string;
  time_class: string;
  end_time: number;
  white: { username: string; rating: number };
  black: { username: string; rating: number };
}

function fromChessCom(entry: ChessComEntry): FoundGame | null {
  if (entry.rules !== 'chess' || !entry.pgn) return null;
  return {
    id: entry.url,
    pgn: entry.pgn,
    white: { name: entry.white.username, rating: entry.white.rating },
    black: { name: entry.black.username, rating: entry.black.rating },
    result: normalizeResult(entry.pgn.match(/\[Result "([^"]+)"\]/)?.[1]),
    playedAt: entry.end_time * 1000,
    speedRu: SPEEDS_RU[entry.time_class] ?? entry.time_class,
  };
}

async function chessComMonths(nick: string): Promise<string[]> {
  const url = `https://api.chess.com/pub/player/${cleanNick(nick).toLowerCase()}/games/archives`;
  const response = await get(url, 'Chess.com');
  if (response.status === 404) throw new Error(`Игрок ${nick.trim()} не найден на Chess.com.`);
  if (!response.ok) throw new Error(`Chess.com ответил ошибкой ${response.status}.`);
  const { archives } = (await response.json()) as { archives: string[] };
  return archives.reverse();
}

async function chessComMonth(url: string): Promise<FoundGame[]> {
  const response = await get(url, 'Chess.com');
  if (!response.ok) throw new Error(`Chess.com ответил ошибкой ${response.status}.`);
  const { games } = (await response.json()) as { games: ChessComEntry[] };
  return games.map(fromChessCom).filter((game) => game !== null).reverse();
}

export async function chessComGames(nick: string): Promise<GamePage> {
  const months = await chessComMonths(nick);
  // Архив разбит по месяцам, а показываем ровными порциями.
  const page = async (index: number, rest: FoundGame[]): Promise<GamePage> => {
    let games = rest;
    let next = index;
    while (games.length < PAGE_SIZE && next < months.length) {
      games = [...games, ...(await chessComMonth(months[next]!))];
      next += 1;
    }
    const left = games.slice(PAGE_SIZE);
    const hasMore = left.length > 0 || next < months.length;
    return { games: games.slice(0, PAGE_SIZE), more: hasMore ? () => page(next, left) : null };
  };
  return page(0, []);
}

// --- Lichess ---------------------------------------------------------------------

interface LichessPlayer {
  user?: { name: string };
  rating?: number;
  aiLevel?: number;
}

interface LichessGame {
  id: string;
  variant: string;
  speed: string;
  status: string;
  lastMoveAt: number;
  players: { white: LichessPlayer; black: LichessPlayer };
  winner?: 'white' | 'black';
  pgn?: string;
}

const lichessPlayer = (player: LichessPlayer): PlayerInfo => ({
  name: player.user?.name ?? (player.aiLevel ? `Stockfish, уровень ${player.aiLevel}` : 'Аноним'),
  rating: player.rating ?? null,
});

/** Не начатые, идущие и отменённые партии разбирать нельзя или нечего. */
const UNUSABLE = new Set(['created', 'started', 'aborted', 'noStart']);
const isOver = (game: LichessGame) => !UNUSABLE.has(game.status);
/** Сколько страниц подряд листать, если на них нет ни одной подходящей партии. */
const MAX_EMPTY_PAGES = 10;

function fromLichess(game: LichessGame): FoundGame | null {
  const standard = game.variant === 'standard' || game.variant === 'fromPosition';
  if (!standard || !game.pgn || !isOver(game)) return null;
  return {
    id: `https://lichess.org/${game.id}`,
    pgn: game.pgn,
    white: lichessPlayer(game.players.white),
    black: lichessPlayer(game.players.black),
    result: game.winner ? (game.winner === 'white' ? '1-0' : '0-1') : '1/2-1/2',
    playedAt: game.lastMoveAt,
    speedRu: SPEEDS_RU[game.speed] ?? game.speed,
  };
}

/**
 * Список партий игрока. С 2026 года Lichess отдаёт его только с личным токеном,
 * а без токена отвечает 404, будто игрока нет.
 */
export async function lichessGames(nick: string, token: string): Promise<GamePage> {
  let page = await lichessPage(nick, token);
  for (let i = 1; page.games.length === 0 && page.more && i < MAX_EMPTY_PAGES; i += 1) {
    page = await page.more();
  }
  return page;
}

async function lichessPage(nick: string, token: string, until?: number): Promise<GamePage> {
  const name = cleanNick(nick);
  const query = new URLSearchParams({
    max: String(PAGE_SIZE),
    pgnInJson: 'true',
    clocks: 'true',
    ...(until && { until: String(until) }),
  });
  const response = await get(`https://lichess.org/api/games/user/${name}?${query}`, 'Lichess', {
    Accept: 'application/x-ndjson',
    ...(token && { Authorization: `Bearer ${token}` }),
  });
  if (response.status === 401) throw new Error('Lichess не принял токен: проверьте его в настройках.');
  if (response.status === 404) {
    throw new Error(
      token
        ? `Игрок ${name} не найден на Lichess.`
        : 'Lichess показывает список партий только с личным токеном. Вставьте токен в настройках или дайте ссылку на партию.',
    );
  }
  if (!response.ok) throw new Error(`Lichess ответил ошибкой ${response.status}.`);
  const all = (await response.text())
    .split('\n')
    .filter(Boolean)
    .map((line) => JSON.parse(line) as LichessGame);
  const oldest = all.at(-1)?.lastMoveAt;
  return {
    games: all.map(fromLichess).filter((game) => game !== null),
    more: all.length === PAGE_SIZE && oldest ? () => lichessPage(nick, token, oldest - 1) : null,
  };
}

// --- Ссылки ----------------------------------------------------------------------

export type GameLink = { site: 'lichess'; id: string } | { site: 'chesscom'; id: string };

export function parseGameLink(text: string): GameLink | null {
  let url: URL;
  try {
    url = new URL(text.trim());
  } catch {
    return null;
  }
  if (/(^|\.)lichess\.org$/.test(url.hostname)) {
    const id = url.pathname.match(/^\/(?:game\/export\/|embed\/(?:game\/)?|game\/)?([a-zA-Z0-9]{8})(?:[a-zA-Z0-9]{4})?(?:\/|$)/)?.[1];
    return id ? { site: 'lichess', id } : null;
  }
  if (/(^|\.)chess\.com$/.test(url.hostname)) {
    const id = url.pathname.match(/\/(?:game|analysis\/game)\/(?:(?:live|daily)\/)?(\d+)/)?.[1];
    return id ? { site: 'chesscom', id } : null;
  }
  return null;
}

/** Глубина поиска партии Chess.com по ссылке в архиве игрока, месяцев. */
const LINK_SEARCH_MONTHS = 6;

export async function gameByLink(link: GameLink, chessComNick: string): Promise<GameRecord> {
  if (link.site === 'lichess') {
    const response = await get(`https://lichess.org/game/export/${link.id}?clocks=true&evals=false`, 'Lichess', {
      Accept: 'application/x-chess-pgn',
    });
    if (response.status === 404) throw new Error('Партия по этой ссылке не найдена на Lichess.');
    if (!response.ok) throw new Error(`Lichess ответил ошибкой ${response.status}.`);
    const game = gameFromPgn(await response.text());
    if (game.result === '*') throw new Error('Эта партия ещё идёт. Разбор откроется, когда она закончится.');
    return game;
  }
  // Публичный API Chess.com не умеет искать по номеру партии, только по архиву игрока.
  if (!chessComNick) {
    throw new Error('Партия Chess.com ищется в архиве игрока. Сначала укажите ник в «Настройках» или найдите партию по нику.');
  }
  const months = (await chessComMonths(chessComNick)).slice(0, LINK_SEARCH_MONTHS);
  for (const month of months) {
    const found = (await chessComMonth(month)).find((game) => game.id.endsWith(`/${link.id}`));
    if (found) return gameFromPgn(found.pgn);
  }
  throw new Error(`Партия не найдена среди партий ${chessComNick.trim()} за последние ${LINK_SEARCH_MONTHS} месяцев.`);
}
