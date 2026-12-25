import { useEffect, useMemo, useState } from 'preact/hooks';
import { getVerdict } from '../adapters/fairPlayGuard';
import { gameFromPgn } from '../core/game';
import { gameIdOf, loadNicks, ownSide, type Find, type StoredReview } from '../core/library';
import { AnalysisSession } from '../core/session';
import { readHandoff } from '../core/site';
import { LIBRARY_EVENT } from '../core/siteBridge';
import { getCoaches, getFinds, getReviews, type StoredCoach } from '../core/storage';
import type { EngineLine, GameRecord } from '../core/types';
import type { BoardScene } from './BoardLayer';
import { BoardView, type BoardPlayer } from './BoardView';
import { FindView } from './FindView';
import { formatClock } from './format';
import { CollectionView, HistoryView } from './LibraryViews';
import { PositionView } from './PositionView';
import { ShadowPanel } from './ShadowPanel';

type View = 'find' | 'review' | 'history' | 'collection';

const VIEWS: Record<View, string> = {
  find: 'Найти партию',
  review: 'Анализ',
  history: 'История',
  collection: 'Коллекция',
};

type Current =
  | { kind: 'game'; game: GameRecord; id: string; side: 'w' | 'b'; ply: number | null }
  | { kind: 'position'; fen: string };

/** Сколько ждать готовый разбор от скрипта, прежде чем считать партию самим. */
const BRIDGE_WAIT_MS = 1_500;

const session = new AnalysisSession();

const viewFromHash = (): View => {
  const name = location.hash.slice(1);
  if (name.startsWith('pgn=')) return 'review';
  return name in VIEWS ? (name as View) : 'find';
};

function waitForBridge(): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, BRIDGE_WAIT_MS);
    document.addEventListener(LIBRARY_EVENT, () => (clearTimeout(timer), resolve()), { once: true });
  });
}

export function StandaloneApp() {
  const [view, setView] = useState(viewFromHash);
  const [current, setCurrent] = useState<Current | null>(null);
  const [handoffError, setHandoffError] = useState<string | null>(null);
  const [reviews, setReviews] = useState<StoredReview[]>([]);
  const [finds, setFinds] = useState<Find[]>([]);
  const [coaches, setCoaches] = useState<StoredCoach[]>([]);

  const reload = async () => {
    setReviews(await getReviews().catch(() => []));
    setFinds(await getFinds().catch(() => []));
    setCoaches(await getCoaches().catch(() => []));
  };

  const go = (next: View) => {
    location.hash = next;
    setView(next);
  };

  const openGame = (game: GameRecord, side: 'w' | 'b', ply: number | null = null, keepAddress = false) => {
    session.reset();
    setCurrent({ kind: 'game', game, id: gameIdOf(game), side, ply });
    if (keepAddress) setView('review');
    else go('review');
  };

  useEffect(() => {
    void reload();
    const onHash = () => setView(viewFromHash());
    const onLibrary = () => void reload();
    const unsubscribe = session.subscribe(() => {
      if (session.state.status === 'done') void reload();
    });
    window.addEventListener('hashchange', onHash);
    document.addEventListener(LIBRARY_EVENT, onLibrary);

    const handoff = readHandoff(location.hash);
    if (handoff) {
      void (async () => {
        if (handoff.fromScript) await waitForBridge();
        try {
          // Адрес с партией остаётся: страницу можно обновить или сохранить в закладки.
          openGame(gameFromPgn(handoff.pgn), handoff.side, null, true);
        } catch (error) {
          setHandoffError((error as Error).message);
          go('find');
        }
      })();
    }
    return () => {
      unsubscribe();
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener(LIBRARY_EVENT, onLibrary);
    };
  }, []);

  const reviewed = useMemo(() => new Set(reviews.map((review) => review.id)), [reviews]);
  const sideOf = (game: GameRecord) => ownSide(game, loadNicks(), null) ?? 'w';

  return (
    <div class="app">
      <header class="top">
        <a class="brand" href="#find" onClick={() => setView('find')}>
          Chess Pro Coach
        </a>
        <nav aria-label="Разделы">
          {(Object.keys(VIEWS) as View[]).map((id) => (
            <button
              key={id}
              type="button"
              aria-current={view === id ? 'page' : undefined}
              disabled={id === 'review' && current === null}
              onClick={() => go(id)}
            >
              {VIEWS[id]}
              {id === 'collection' && finds.length > 0 && <span class="count">{finds.length}</span>}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {handoffError && view === 'find' && (
          <p class="message-error" role="alert">
            {handoffError}
          </p>
        )}
        {view === 'find' && (
          <FindView
            reviewed={reviewed}
            onGame={(game, side) => openGame(game, side)}
            onPosition={(fen) => {
              session.reset();
              setCurrent({ kind: 'position', fen });
              go('review');
            }}
          />
        )}
        {view === 'review' &&
          (current === null ? (
            <p class="muted">Открываю партию…</p>
          ) : current.kind === 'position' ? (
            <PositionView fen={current.fen} />
          ) : (
            <GameReview key={`${current.id}:${current.ply}`} current={current} coaches={coaches} />
          ))}
        {view === 'history' && (
          <HistoryView reviews={reviews} onOpen={({ game }) => openGame(game, sideOf(game))} />
        )}
        {view === 'collection' && (
          <CollectionView finds={finds} onOpen={(find) => openGame(gameFromPgn(find.pgn), find.color, find.ply)} />
        )}
      </main>
    </div>
  );
}

interface GameReviewProps {
  current: Extract<Current, { kind: 'game' }>;
  coaches: StoredCoach[];
}

function GameReview({ current, coaches }: GameReviewProps) {
  const { game } = current;
  const [side, setSide] = useState(current.side);
  const [scene, setScene] = useState<BoardScene | null>(null);
  const [ply, setPly] = useState(0);
  const [state, setState] = useState(session.state);
  useEffect(() => session.subscribe(() => setState(session.state)), []);

  const evaluation = (): { line: EngineLine; mover: 'w' | 'b' } | null => {
    const last = state.moves[ply - 1];
    if (last) return { line: last.evalAfter, mover: last.color };
    const first = state.moves[0];
    return ply === 0 && first ? { line: first.linesBefore[0]!, mover: first.color } : null;
  };
  const player = (color: 'w' | 'b'): BoardPlayer => {
    const { name, rating } = color === 'w' ? game.white : game.black;
    const move = game.moves.slice(0, ply).findLast((item) => item.color === color);
    return { name, rating, clock: move && move.clockSec !== null ? formatClock(move.clockSec) : null };
  };

  return (
    <div class="review">
      <div>
        <BoardView
          scene={scene ?? { fen: game.initialFen }}
          side={side}
          evaluation={evaluation()}
          players={{ w: player('w'), b: player('b') }}
        />
        <button type="button" class="button flip" onClick={() => setSide(side === 'w' ? 'b' : 'w')}>
          Перевернуть доску
        </button>
      </div>
      <ShadowPanel
        session={session}
        verdict={getVerdict()}
        capture={() => game}
        harvested={coaches}
        onShowPly={(_game, next) => setPly(next)}
        onScene={(next) => {
          setScene(next);
          if (next === null) setPly(0);
        }}
        bottomSide={() => null}
        initialPly={current.ply}
      />
    </div>
  );
}
