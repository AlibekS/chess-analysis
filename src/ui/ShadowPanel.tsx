import { useEffect, useRef, useState } from 'preact/hooks';
import type { Verdict } from '../adapters/fairPlayGuard';
import { gameFromPgn } from '../core/game';
import { PROFILES } from '../core/gameAnalyzer';
import { readSetting, writeSetting } from '../core/gm';
import type { AnalysisSession, SessionState } from '../core/session';
import type { DepthProfile, GameRecord } from '../core/types';
import { CoachCard, davidPortrait } from './CoachCard';
import { MoveList } from './MoveList';
import { Summary } from './Summary';

export function LauncherButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" class="launcher" onClick={onOpen}>
      <img src={davidPortrait} alt="" />
      Pro-разбор (Дэвид)
    </button>
  );
}

function ManualPgn({ onSubmit }: { onSubmit: (pgn: string) => string | null }) {
  const [pgn, setPgn] = useState('');
  const [error, setError] = useState<string | null>(null);
  return (
    <form
      class={`manual card${error ? ' error' : ''}`}
      onSubmit={(event) => {
        event.preventDefault();
        setError(onSubmit(pgn));
      }}
    >
      <label for="cpc-pgn">Вставьте PGN партии</label>
      <textarea
        id="cpc-pgn"
        value={pgn}
        spellcheck={false}
        placeholder="1. e4 e5 2. Nf3 Nc6 …"
        onInput={(event) => setPgn(event.currentTarget.value)}
      />
      {error && <p role="alert">{error}</p>}
      <button type="submit" class="button primary">
        Разобрать PGN
      </button>
    </form>
  );
}

function coachMessage(state: SessionState, verdict: Verdict): string {
  if (!verdict.allowed) return verdict.messageRu;
  switch (state.status) {
    case 'loading':
      return 'Готовлю движок. При первом запуске он скачивается, дальше берётся из памяти браузера.';
    case 'analyzing':
      return 'Проверяю партию ход за ходом. Готовые ходы уже можно открывать.';
    case 'done':
      return 'Разбор готов. Выберите ход в списке или листайте стрелками ← и →.';
    case 'stopped':
      return 'Разбор остановлен. Посчитанные ходы остались в списке.';
    case 'error':
      return 'Разбор не удался. Причина указана ниже.';
    default:
      return 'Вставьте PGN, и я разберу партию.';
  }
}

export interface ShadowPanelProps {
  session: AnalysisSession;
  verdict: Verdict;
  capture: () => GameRecord | null;
  onClose: () => void;
}

export function ShadowPanel({ session, verdict, capture, onClose }: ShadowPanelProps) {
  const [state, setState] = useState(session.state);
  const [profile, setProfile] = useState<DepthProfile>(() => {
    const saved = readSetting<string>('depthProfile', 'standard');
    return saved in PROFILES ? (saved as DepthProfile) : 'standard';
  });
  const [selectedPly, setSelectedPly] = useState<number | null>(null);
  const [manual, setManual] = useState(false);
  const [captureError, setCaptureError] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => session.subscribe(() => setState(session.state)), [session]);

  const analyse = (game: GameRecord) => {
    setSelectedPly(null);
    setManual(false);
    setCaptureError(null);
    void session.start(game, profile);
  };

  const analysePage = () => {
    try {
      const game = capture();
      if (game) return analyse(game);
      setCaptureError('Не удалось прочитать партию со страницы. Вставьте её PGN.');
    } catch (error) {
      setCaptureError((error as Error).message);
    }
    setManual(true);
  };

  useEffect(() => {
    panel.current?.focus();
  }, []);

  // Автозапуск при открытии и после смены партии (сессия при этом сбрасывается).
  useEffect(() => {
    if (verdict.allowed && state.status === 'idle' && !manual) analysePage();
  }, [verdict.allowed, state.status, manual]);

  const { game } = state;
  const busy = state.status === 'loading' || state.status === 'analyzing';
  const index = selectedPly === null ? -1 : selectedPly - 1;
  const selected = state.moves[index] ?? null;

  const onKeyDown = (event: KeyboardEvent) => {
    const target = event.target as HTMLElement;
    if (!game || target.matches('textarea, select')) return;
    const last = game.moves.length;
    const current = selectedPly ?? 0;
    const next = {
      ArrowLeft: Math.max(1, current - 1),
      ArrowRight: Math.min(last, current + 1),
      ArrowUp: 1,
      ArrowDown: last,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setSelectedPly(next);
  };

  return (
    <div
      class="panel"
      role="dialog"
      aria-label="Pro-разбор партии"
      tabIndex={-1}
      ref={panel}
      onKeyDown={onKeyDown}
    >
      <header class="header">
        <h2>Pro-разбор</h2>
        <select
          aria-label="Глубина анализа"
          value={profile}
          onChange={(event) => {
            const value = event.currentTarget.value as DepthProfile;
            setProfile(value);
            writeSetting('depthProfile', value);
          }}
        >
          {Object.entries(PROFILES).map(([id, { labelRu, depth }]) => (
            <option key={id} value={id}>
              {labelRu} ({depth})
            </option>
          ))}
        </select>
        <button type="button" class="icon-button" aria-label="Закрыть" onClick={onClose}>
          ×
        </button>
      </header>

      <CoachCard
        move={selected}
        clockSec={game?.moves[index]?.clockSec ?? null}
        message={coachMessage(state, verdict)}
      />
      <div class="row">
        <button type="button" class="button" disabled title="Появится на этапе 3">
          ⭐ Лучший ход
        </button>
        <button type="button" class="button" disabled title="Появится на этапе 3">
          💡 Пояснить ход
        </button>
      </div>

      <div class="scroll">
        {busy && (
          <section class="card">
            <span>
              {state.status === 'loading' ? 'Загрузка Stockfish 19' : 'Анализ партии'}:{' '}
              {Math.round(state.progress * 100)}%
            </span>
            <div
              class="progress"
              role="progressbar"
              aria-label="Ход анализа"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(state.progress * 100)}
            >
              <div style={{ width: `${state.progress * 100}%` }} />
            </div>
            <button type="button" class="button" onClick={() => session.stop()}>
              Остановить
            </button>
          </section>
        )}
        {(state.error ?? captureError) && (
          <section class="card error" role="alert">
            <p>{state.error ?? captureError}</p>
          </section>
        )}

        {verdict.allowed && !busy && (
          <div class="row">
            {game && (
              <button type="button" class="button" onClick={() => analyse(game)}>
                Пересчитать
              </button>
            )}
            <button type="button" class="button" onClick={analysePage}>
              Партия со страницы
            </button>
            {!manual && (
              <button type="button" class="button" onClick={() => setManual(true)}>
                Вставить PGN
              </button>
            )}
          </div>
        )}
        {verdict.allowed && !busy && manual && (
          <ManualPgn
            onSubmit={(pgn) => {
              try {
                analyse(gameFromPgn(pgn));
                return null;
              } catch (error) {
                return (error as Error).message;
              }
            }}
          />
        )}

        <section class="card pro-stub">
          <h3>Pro-метрики</h3>
          <p>«Нашли бы», острота и рейтинг* появятся на этапе&nbsp;2.</p>
        </section>

        {game && (
          <>
            <Summary game={game} moves={state.moves} accuracy={state.accuracy} />
            <MoveList
              moves={game.moves}
              analysis={state.moves}
              selectedPly={selectedPly}
              onSelect={setSelectedPly}
            />
          </>
        )}
      </div>
    </div>
  );
}
