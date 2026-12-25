import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { getVerdict } from '../adapters/fairPlayGuard';
import { gameFromPgn } from '../core/game';
import { gameIdOf, loadNicks, ownSide, type Find, type StoredReview } from '../core/library';
import { AnalysisSession } from '../core/session';
import { normalizeFen } from '../core/positionAnalysis';
import { fenHash, gameHash, readFen, readHandoff } from '../core/site';
import { LIBRARY_EVENT } from '../core/siteBridge';
import { getCoaches, getFinds, getReviews, type StoredCoach } from '../core/storage';
import type { EngineLine, GameRecord } from '../core/types';
import type { BoardScene } from './BoardLayer';
import { BoardView, type BoardPlayer } from './BoardView';
import { FindView } from './FindView';
import { formatClock } from './format';
import { CollectionView, HistoryView } from './LibraryViews';
import { PositionView } from './PositionView';
import { SettingsPage } from './Settings';
import { ShadowPanel } from './ShadowPanel';

type View = 'find' | 'review' | 'history' | 'collection' | 'settings';

const VIEWS: Record<View, string> = {
  find: 'Найти партию',
  review: 'Анализ',
  history: 'История',
  collection: 'Коллекция',
  settings: 'Настройки',
};

type Current =
  | {
      kind: 'game';
      game: GameRecord;
      id: string;
      side: 'w' | 'b';
      /** Чьи находки сохранять, если ник не указан. */
      owner: 'w' | 'b' | null;
      ply: number | null;
    }
  | { kind: 'position'; fen: string };

/** Сколько ждать готовый разбор от скрипта, прежде чем считать партию самим. */
const BRIDGE_WAIT_MS = 1_500;

const session = new AnalysisSession();

function waitForBridge(): Promise<void> {
  return new Promise((resolve) => {
    const timer = setTimeout(resolve, BRIDGE_WAIT_MS);
    document.addEventListener(LIBRARY_EVENT, () => (clearTimeout(timer), resolve()), { once: true });
  });
}

const BUSY = new Set(['loading', 'analyzing', 'loading-maia', 'pro']);

/** Доля готовности фонового разбора для меню; null, если ничего не считается. */
function useProgress(): number | null {
  const read = () => (BUSY.has(session.state.status) ? Math.round(session.state.progress * 100) : null);
  const [progress, setProgress] = useState(read);
  useEffect(() => session.subscribe(() => setProgress(read())), []);
  return progress;
}

export function StandaloneApp() {
  const [view, setView] = useState<View>('find');
  const [current, setCurrent] = useState<Current | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [reviews, setReviews] = useState<StoredReview[]>([]);
  const [finds, setFinds] = useState<Find[]>([]);
  const [coaches, setCoaches] = useState<StoredCoach[]>([]);
  const progress = useProgress();
  /** Адрес открытой партии: по нему возвращаемся с других вкладок. */
  const reviewHash = useRef<string | null>(null);

  const reload = async () => {
    setReviews(await getReviews().catch(() => []));
    setFinds(await getFinds().catch(() => []));
    setCoaches(await getCoaches().catch(() => []));
  };

  /** Показывает то, что записано в адресе. Это единственный способ сменить экран. */
  const applyAddress = async () => {
    const hash = location.hash.slice(1);
    const handoff = readHandoff(hash);
    const fen = readFen(hash);
    if (!handoff && !fen) {
      const name = hash in VIEWS ? (hash as View) : 'find';
      // «Анализ» без партии показать нечем.
      setView(name === 'review' ? 'find' : name);
      return;
    }
    // Возврат к уже открытой партии: разбор мог продолжаться в фоне, начинать заново не нужно.
    if (reviewHash.current === hash) {
      setView('review');
      return;
    }
    try {
      if (handoff) {
        const isFirst = reviewHash.current === null;
        const game = gameFromPgn(handoff.pgn);
        reviewHash.current = hash;
        setView('review');
        if (handoff.fromScript && isFirst) await waitForBridge();
        session.reset();
        const { side, ply, isOwn } = handoff;
        setCurrent({ kind: 'game', game, id: gameIdOf(game), side, ply, owner: isOwn ? side : null });
      } else {
        const position = normalizeFen(fen!);
        reviewHash.current = hash;
        session.reset();
        setCurrent({ kind: 'position', fen: position });
        setView('review');
      }
      setError(null);
    } catch (reason) {
      setError(`Не удалось открыть партию. ${(reason as Error).message}`);
      go('find');
    }
  };

  const go = (hash: string) => {
    if (location.hash.slice(1) === hash) void applyAddress();
    else location.hash = hash;
  };
  const openGame = (pgn: string, side: 'w' | 'b', isOwn = false, ply: number | null = null) =>
    go(gameHash({ pgn, side, isOwn, ply }));

  useEffect(() => {
    void reload();
    const onHash = () => void applyAddress();
    const onLibrary = () => void reload();
    const unsubscribe = session.subscribe(() => {
      if (session.state.status === 'done') void reload();
    });
    window.addEventListener('hashchange', onHash);
    document.addEventListener(LIBRARY_EVENT, onLibrary);
    void applyAddress();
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
        <a class="brand" href="#find">
          Chess Pro Coach
        </a>
        <nav aria-label="Разделы">
          {(Object.keys(VIEWS) as View[]).map((id) => (
            <button
              key={id}
              type="button"
              aria-current={view === id ? 'page' : undefined}
              disabled={id === 'review' && current === null}
              onClick={() => go(id === 'review' ? reviewHash.current! : id)}
            >
              {VIEWS[id]}
              {id === 'review' && progress !== null && view !== 'review' && (
                <span class="count busy">{progress}%</span>
              )}
              {id === 'collection' && finds.length > 0 && <span class="count">{finds.length}</span>}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {error && view !== 'review' && (
          <p class="message-error" role="alert">
            {error}
          </p>
        )}
        {view === 'find' && (
          <FindView
            reviewed={reviewed}
            onGame={(game, side, isOwn) => openGame(game.pgn, side, isOwn)}
            onPosition={(fen) => go(fenHash(fen))}
          />
        )}
        {view === 'review' &&
          (current === null ? (
            <p class="muted">Открываю партию…</p>
          ) : current.kind === 'position' ? (
            <PositionView key={current.fen} fen={current.fen} />
          ) : (
            <GameReview key={`${current.id}:${current.ply}`} current={current} coaches={coaches} />
          ))}
        {view === 'history' && (
          <HistoryView reviews={reviews} onOpen={({ game }) => openGame(game.pgn, sideOf(game))} />
        )}
        {view === 'collection' && (
          <CollectionView finds={finds} onOpen={(find) => openGame(find.pgn, find.color, true, find.ply)} />
        )}
        {view === 'settings' && <SettingsPage />}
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
        bottomSide={() => current.owner}
        initialPly={current.ply}
      />
    </div>
  );
}
