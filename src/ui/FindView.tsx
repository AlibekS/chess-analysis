import { useState } from 'preact/hooks';
import {
  chessComGames,
  gameByLink,
  lichessGames,
  parseGameLink,
  type FoundGame,
  type GamePage,
} from '../adapters/apiImporter';
import { gameFromPgn } from '../core/game';
import { readSetting } from '../core/gm';
import { gameIdOf, loadNicks, saveNicks } from '../core/library';
import { looksLikeFen, normalizeFen } from '../core/positionAnalysis';
import type { GameRecord } from '../core/types';

type Site = 'chesscom' | 'lichess';

interface FindViewProps {
  /** isOwn: партия найдена по нику, и искали именно этого игрока. */
  onGame: (game: GameRecord, side: 'w' | 'b', isOwn: boolean) => void;
  onPosition: (fen: string) => void;
  /** Уже разобранные партии. */
  reviewed: ReadonlySet<string>;
}

const formatDate = (time: number) =>
  new Date(time).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short', year: 'numeric' });

function outcome(game: FoundGame, side: 'w' | 'b'): { text: string; kind: string } {
  if (game.result === '1/2-1/2') return { text: 'Ничья', kind: 'draw' };
  const won = (game.result === '1-0') === (side === 'w');
  return won ? { text: 'Победа', kind: 'win' } : { text: 'Поражение', kind: 'loss' };
}

export function FindView({ onGame, onPosition, reviewed }: FindViewProps) {
  const [nicks, setNicks] = useState(loadNicks);
  const [site, setSite] = useState<Site>(nicks.chesscom || !nicks.lichess ? 'chesscom' : 'lichess');
  const [query, setQuery] = useState(nicks[site]);
  const [found, setFound] = useState<{ nick: string; games: FoundGame[]; more: GamePage['more'] } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [text, setText] = useState('');
  const [textError, setTextError] = useState<string | null>(null);

  const load = async (task: () => Promise<void>) => {
    setLoading(true);
    setError(null);
    try {
      await task();
    } catch (reason) {
      setError((reason as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const search = () =>
    load(async () => {
      const link = parseGameLink(query);
      if (link) {
        const game = await gameByLink(link, nicks.chesscom);
        const own = [nicks.chesscom, nicks.lichess].filter(Boolean).map((nick) => nick.toLowerCase());
        return onGame(game, own.includes(game.black.name.toLowerCase()) ? 'b' : 'w', false);
      }
      setFound(null);
      const nick = query.trim();
      const page =
        site === 'chesscom' ? await chessComGames(nick) : await lichessGames(nick, readSetting('lichessToken', ''));
      setFound({ nick, ...page });
    });

  const more = () =>
    load(async () => {
      const page = await found!.more!();
      setFound({ ...found!, games: [...found!.games, ...page.games], more: page.more });
    });

  const openText = () => {
    try {
      setTextError(null);
      if (looksLikeFen(text)) onPosition(normalizeFen(text));
      else onGame(gameFromPgn(text), 'w', false);
    } catch (reason) {
      setTextError((reason as Error).message);
    }
  };

  const isMine = found !== null && nicks[site].toLowerCase() === found.nick.toLowerCase();

  return (
    <div class="find">
      <section class="card">
        <h2>Найти партию</h2>
        <form
          class="search"
          onSubmit={(event) => {
            event.preventDefault();
            void search();
          }}
        >
          <div class="sites" role="group" aria-label="Сайт">
            {(['chesscom', 'lichess'] as const).map((id) => (
              <button
                key={id}
                type="button"
                class="button"
                aria-pressed={site === id}
                onClick={() => {
                  if (query === nicks[site]) setQuery(nicks[id]);
                  setSite(id);
                  setFound(null);
                  setError(null);
                }}
              >
                {id === 'chesscom' ? 'Chess.com' : 'Lichess'}
              </button>
            ))}
          </div>
          <label for="find-query">Ник игрока или ссылка на партию</label>
          <div class="search-row">
            <input
              id="find-query"
              value={query}
              autocomplete="off"
              autocapitalize="off"
              spellcheck={false}
              onInput={(event) => setQuery(event.currentTarget.value)}
            />
            <button type="submit" class="button primary" disabled={loading || !query.trim()}>
              {loading ? 'Ищу…' : 'Найти'}
            </button>
          </div>
        </form>
        {error && (
          <p class="message-error" role="alert">
            {error}
          </p>
        )}
        {found && (
          <>
            <div class="results-head">
              <span>
                {found.games.length > 0 ? `Последние партии ${found.nick}` : 'Подходящих партий нет: нужны завершённые классические шахматы.'}
              </span>
              {!isMine && found.games.length > 0 && (
                <button
                  type="button"
                  class="link"
                  onClick={() => {
                    const next = { ...nicks, [site]: found.nick };
                    setNicks(next);
                    saveNicks(next);
                  }}
                >
                  Это мой ник
                </button>
              )}
            </div>
            <ul class="games">
              {found.games.map((game) => {
                const side = game.black.name.toLowerCase() === found.nick.toLowerCase() ? 'b' : 'w';
                const { text: label, kind } = outcome(game, side);
                return (
                  <li key={game.id}>
                    <button
                      type="button"
                      onClick={() => {
                        try {
                          onGame(gameFromPgn(game.pgn), side, true);
                        } catch (reason) {
                          setError((reason as Error).message);
                        }
                      }}
                    >
                      <span class={`outcome ${kind}`}>{label}</span>
                      <span class="pair">
                        <span>
                          <i class="stone white" />
                          {game.white.name} <small class="muted">{game.white.rating}</small>
                        </span>
                        <span>
                          <i class="stone black" />
                          {game.black.name} <small class="muted">{game.black.rating}</small>
                        </span>
                      </span>
                      <span class="muted when">
                        {formatDate(game.playedAt)}, {game.speedRu}
                        {isReviewed(game, reviewed) && <b> · разобрана</b>}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            {found.more && (
              <button type="button" class="button" disabled={loading} onClick={() => void more()}>
                {loading ? 'Загружаю…' : 'Показать ещё'}
              </button>
            )}
          </>
        )}
      </section>

      <section class="card">
        <h2>Вставить PGN или FEN</h2>
        <form
          class="manual"
          onSubmit={(event) => {
            event.preventDefault();
            openText();
          }}
        >
          <label for="find-text">Запись партии или расстановка позиции</label>
          <textarea
            id="find-text"
            value={text}
            spellcheck={false}
            placeholder="1. e4 e5 2. Nf3 Nc6 …"
            onInput={(event) => setText(event.currentTarget.value)}
          />
          {textError && (
            <p class="message-error" role="alert">
              {textError}
            </p>
          )}
          <button type="submit" class="button primary" disabled={!text.trim()}>
            Разобрать
          </button>
        </form>
      </section>
    </div>
  );
}

const reviewIds = new Map<string, string>();

function isReviewed(found: FoundGame, reviewed: ReadonlySet<string>): boolean {
  if (reviewed.size === 0) return false;
  let id = reviewIds.get(found.id);
  if (id === undefined) {
    try {
      id = gameIdOf(gameFromPgn(found.pgn));
    } catch {
      id = '';
    }
    reviewIds.set(found.id, id);
  }
  return reviewed.has(id);
}
