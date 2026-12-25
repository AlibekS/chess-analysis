import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import type { Verdict } from '../adapters/fairPlayGuard';
import { gameFromPgn } from '../core/game';
import { PROFILES } from '../core/gameAnalyzer';
import { askCoach, isLlmReady } from '../core/byokLlm';
import { coachList, loadChoice, saveChoice } from '../core/coaches';
import { compareWithBest, explainMove, formatLine } from '../core/explainerRu';
import { readSetting, writeSetting } from '../core/gm';
import { ownSide } from '../core/library';
import type { AnalysisSession, SessionState } from '../core/session';
import { plural } from '../core/russian';
import { isSpeechSupported, speak, stopSpeaking } from '../core/speech';
import type { StoredCoach } from '../core/storage';
import type { AnalyzedMove, DepthProfile, GameRecord } from '../core/types';
import { Chess } from 'chess.js';
import type { BoardScene } from './BoardLayer';
import { CoachCard } from './CoachCard';
import { CoachMenu } from './CoachMenu';
import { playerElo } from '../core/proAnalyzer';
import { EvalGraph } from './EvalGraph';
import { ExplainCard } from './ExplainCard';
import { MoveControls } from './MoveControls';
import { MoveList } from './MoveList';
import { ProMetricsCard } from './ProMetricsCard';
import { loadKeys, Settings, useLibraryChange } from './Settings';
import { Summary } from './Summary';

const VARIATION_PLIES = 6;
const VARIATION_STEP_MS = 1_100;

/** Позиции главной линии: до хода, затем после каждого полухода. */
function variationFens(move: AnalyzedMove): string[] {
  const chess = new Chess(move.fenBefore);
  const fens = [chess.fen()];
  for (const san of move.linesBefore[0]!.pvSan.slice(0, VARIATION_PLIES)) {
    chess.move(san);
    fens.push(chess.fen());
  }
  return fens;
}

function loadProfile(): DepthProfile {
  const saved = readSetting<string>('depthProfile', 'standard');
  return saved in PROFILES ? (saved as DepthProfile) : 'standard';
}

const positionKey = (fen: string) => fen.split(' ').slice(0, 4).join(' ');

function isRepetition(game: GameRecord, ply: number): boolean {
  const key = positionKey(game.moves[ply - 1]!.fenAfter);
  const fens = [game.initialFen, ...game.moves.slice(0, ply).map((move) => move.fenAfter)];
  return fens.filter((fen) => positionKey(fen) === key).length >= 3;
}

export function LauncherButton({ onOpen }: { onOpen: () => void }) {
  return (
    <button type="button" class="launcher" onClick={onOpen}>
      <img src={coachList([], 'friendly')[0]!.avatarDataUrl} alt="" />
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

function coachMessage(state: SessionState, verdict: Verdict, isAtStart: boolean): string {
  if (!verdict.allowed) return verdict.messageRu;
  if (isAtStart) return 'Начальная позиция. Листайте ходы кнопками внизу.';
  switch (state.status) {
    case 'loading':
      return 'Готовлю движок. При первом запуске он скачивается, дальше берётся из памяти браузера.';
    case 'analyzing':
      return 'Проверяю партию ход за ходом. Готовые ходы уже можно открывать.';
    case 'loading-maia':
      return 'Ходы проверены. Загружаю модель, которая играет как человек: это нужно один раз.';
    case 'pro':
      return 'Смотрю, что сыграли бы любители и где легко ошибиться.';
    case 'done':
      if (state.isSaved) {
        return `Открыт сохранённый разбор: ${PROFILES[state.profile].labelRu.toLowerCase()}. Выберите ход в списке или листайте кнопками внизу.`;
      }
      return 'Разбор готов. Выберите ход в списке или листайте кнопками внизу.';
    case 'stopped':
      return 'Разбор остановлен. Посчитанные ходы остались в списке.';
    case 'error':
      return 'Разбор не удался. Причина указана ниже.';
    default:
      return 'Вставьте PGN, и я разберу партию.';
  }
}

const STAGE_RU: Partial<Record<SessionState['status'], string>> = {
  loading: 'Загрузка Stockfish 19',
  analyzing: 'Анализ партии',
  'loading-maia': 'Загрузка Maia',
  pro: 'Pro-метрики',
};

function proMessage(state: SessionState, isMoveSelected: boolean): string {
  if (STAGE_RU[state.status]) return 'Появятся, когда закончится анализ.';
  if (state.notice) return state.notice;
  if (state.status !== 'done') return 'Посчитаются вместе с разбором партии.';
  return isMoveSelected ? 'Для этого хода метрик нет.' : 'Выберите ход, чтобы увидеть метрики.';
}

export interface ShadowPanelProps {
  session: AnalysisSession;
  verdict: Verdict;
  capture: () => GameRecord | null;
  /** Портреты, собранные на Chess.com. */
  harvested: StoredCoach[];
  /** Перевести доску страницы на ход партии (0: начальная позиция). */
  onShowPly: (game: GameRecord, ply: number) => void;
  /** Нарисовать пометки или вариант поверх доски. */
  onScene: (scene: BoardScene | null) => void;
  /** Кто внизу доски; null, если доски нет. */
  bottomSide: () => 'w' | 'b' | null;
  /** Ход, на котором открыть разбор. */
  initialPly?: number | null;
  /** Открыть партию на сайте разбора. */
  onOpenSite?: (game: GameRecord) => void;
  /** Без обработчика панель встроена в страницу сайта и не закрывается. */
  onClose?: () => void;
}

export function ShadowPanel({
  session,
  verdict,
  capture,
  harvested,
  onShowPly,
  onScene,
  bottomSide,
  initialPly = null,
  onOpenSite,
  onClose,
}: ShadowPanelProps) {
  const isDocked = onClose === undefined;
  const [state, setState] = useState(session.state);
  const [profile, setProfile] = useState(loadProfile);
  const [keys, setKeys] = useState(loadKeys);
  const [choice, setChoice] = useState(loadChoice);
  const [isMenuOpen, setMenuOpen] = useState(false);
  const [voice, setVoice] = useState(() => isSpeechSupported() && readSetting<boolean>('voice', false));
  const [isExplaining, setExplaining] = useState(false);
  /** Режим «Лучший ход»: сколько полуходов варианта сыграно; null, если показана партия. */
  const [variationStep, setVariationStep] = useState<number | null>(null);
  const [isVariationPlaying, setVariationPlaying] = useState(false);
  /** 0: начальная позиция, null: ход ещё не выбирали. */
  const [selectedPly, setSelectedPly] = useState<number | null>(null);
  const [manual, setManual] = useState(false);
  const [captureError, setCaptureError] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => session.subscribe(() => setState(session.state)), [session]);
  useLibraryChange(() => {
    setProfile(loadProfile());
    setChoice(loadChoice());
    setVoice(isSpeechSupported() && readSetting<boolean>('voice', false));
  });

  const analyse = (game: GameRecord, recompute = false) => {
    // Ход из ссылки или коллекции может не относиться к этой партии.
    setSelectedPly(initialPly === null ? null : Math.min(initialPly, game.moves.length));
    setManual(false);
    setCaptureError(null);
    void session.start(game, {
      profile,
      lichessToken: keys.lichessToken,
      ownSide: ownSide(game, keys.nicks, bottomSide()),
      recompute,
    });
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
  const stage = STAGE_RU[state.status];
  const busy = stage !== undefined;
  const index = selectedPly === null ? -1 : selectedPly - 1;
  const selected = state.moves[index] ?? null;

  const keyPlies = state.moves.flatMap((move) => (move?.isKeyMoment ? [move.ply] : []));
  const previousKey = keyPlies.findLast((ply) => ply < (selectedPly ?? 0));
  const nextKey = keyPlies.find((ply) => ply > (selectedPly ?? 0));

  const coaches = coachList(harvested, choice.tone);
  const coach = coaches.find((item) => item.id === choice.id) ?? coaches[0]!;
  const elo = game ? playerElo(game, selected?.color ?? 'w') : 0;

  const explanation = useMemo(
    () =>
      game && selected
        ? explainMove({
            move: selected,
            previous: state.moves[index - 1] ?? null,
            openingRu: state.opening?.nameRu ?? null,
            tone: choice.tone,
            elo,
            isRepetition: isRepetition(game, selected.ply),
          })
        : null,
    [game, selected, choice.tone],
  );
  const variation = useMemo(() => (selected ? variationFens(selected) : []), [selected]);
  const lastStep = variation.length - 1;

  const closeVariation = () => {
    setVariationStep(null);
    setVariationPlaying(false);
  };
  const toggleBest = () => {
    if (!selected) return;
    if (variationStep === null) setVariationStep(0);
    else closeVariation();
  };

  // Другой ход: вариант прошлого хода больше не нужен.
  useEffect(closeVariation, [selectedPly, game]);

  useEffect(() => {
    if (!isVariationPlaying || variationStep === null) return undefined;
    if (variationStep >= lastStep) {
      setVariationPlaying(false);
      return undefined;
    }
    const timer = setTimeout(() => setVariationStep(variationStep + 1), VARIATION_STEP_MS);
    return () => clearTimeout(timer);
  }, [isVariationPlaying, variationStep, lastStep]);

  // Доска страницы двигается только при смене хода: повторный щелчок по нему ничего не изменит.
  const shownPly = useRef<number | null>(null);
  const showPly = (current: GameRecord, ply: number) => {
    if (shownPly.current === ply) return;
    shownPly.current = ply;
    onShowPly(current, ply);
  };
  useEffect(() => {
    shownPly.current = null;
  }, [game]);

  // Доска: партия, лучший ход со стрелкой или шаг варианта. Зависит от значений, а не от самого
  // объекта хода: пока идёт анализ, он обновляется, а рисовать заново нечего.
  const bestLine = selected?.linesBefore[0]!.pvUci.join(' ');
  useEffect(() => {
    if (!game || selectedPly === null) {
      onScene(null);
    } else if (selectedPly === 0) {
      showPly(game, 0);
      onScene({ fen: game.initialFen, isVariation: true });
    } else if (variationStep === null || !selected) {
      showPly(game, selectedPly);
      const played = game.moves[selectedPly - 1]!;
      onScene({
        fen: played.fenAfter,
        ...(selected && { badge: { square: played.uci.slice(2, 4), badge: selected.badge } }),
      });
    } else if (variationStep === 0) {
      const squares = { from: selected.bestUci.slice(0, 2), to: selected.bestUci.slice(2, 4) };
      showPly(game, selectedPly - 1);
      onScene({
        fen: selected.fenBefore,
        arrow: squares,
        highlights: [squares.from, squares.to],
        // К начальной позиции доску страницы не перевести: показываем свою без ожидания.
        isVariation: selectedPly === 1,
      });
    } else {
      const uci = selected.linesBefore[0]!.pvUci[variationStep - 1]!;
      onScene({
        fen: variation[variationStep]!,
        highlights: [uci.slice(0, 2), uci.slice(2, 4)],
        isVariation: true,
      });
    }
  }, [game, selectedPly, selected?.badge, bestLine, variationStep]);
  useEffect(
    () => () => {
      onScene(null);
      stopSpeaking();
    },
    [],
  );

  const coachText =
    variationStep !== null && selected
      ? variationStep === 0
        ? compareWithBest(selected, state.moves[index - 1] ?? null, choice.tone)
        : `Вариант: ${formatLine(selected.fenBefore, selected.linesBefore[0]!.pvSan, variationStep)}`
      : (explanation?.short ?? coachMessage(state, verdict, selectedPly === 0));

  useEffect(() => {
    if (!voice) return;
    // Ходы варианта мелькают слишком быстро для голоса.
    if (variationStep) return;
    if (isExplaining && explanation && variationStep === null) {
      speak(explanation.sections.map(({ text }) => text).join(' '));
    } else if (explanation) speak(coachText);
    else stopSpeaking();
    // Реплика звучит один раз на ход: уточнение разбора в фоне её не перезапускает.
  }, [voice, game, selectedPly, explanation !== null, isExplaining, variationStep === 0, choice.tone]);

  // Стрелки работают на всей странице, пока открыт разбор: щёлкать по панели не нужно.
  // Перехват на фазе погружения не даёт Chess.com сделать по тому же нажатию второй шаг.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.composedPath()[0];
      const typing =
        target instanceof HTMLElement &&
        (target.isContentEditable || target.matches('textarea, select, input'));
      // Во время партии клавиши принадлежат Chess.com.
      if (!verdict.allowed || !game || typing || event.ctrlKey || event.altKey || event.metaKey) return;
      const action = {
        // На кнопках меню и настроек пробел нажимает кнопку, на ходах и листании показывает лучший ход.
        Space:
          target instanceof Element &&
          target.closest('button, summary, a, label') &&
          !target.closest('.moves, .controls')
            ? undefined
            : toggleBest,
        KeyE: () => setExplaining(!isExplaining),
        Escape: variationStep === null ? undefined : closeVariation,
      }[event.code];
      if (action && selected) {
        event.preventDefault();
        event.stopImmediatePropagation();
        // Иначе Firefox при отпускании пробела ещё и нажмёт кнопку в фокусе.
        panel.current?.focus();
        action();
        return;
      }
      const last = game.moves.length;
      const current = selectedPly ?? 0;
      const next = {
        ArrowLeft: Math.max(0, current - 1),
        ArrowRight: Math.min(last, current + 1),
        ArrowUp: 0,
        ArrowDown: last,
        // По расположению клавиши, чтобы работало и в русской раскладке.
        KeyK: nextKey,
      }[event.code];
      if (next === undefined) return;
      event.preventDefault();
      event.stopImmediatePropagation();
      setSelectedPly(next);
    };
    window.addEventListener('keydown', onKeyDown, true);
    return () => window.removeEventListener('keydown', onKeyDown, true);
  }, [verdict.allowed, game, selectedPly, selected, nextKey, variationStep, isExplaining]);

  return (
    <div
      class={isDocked ? 'panel docked' : 'panel'}
      role={isDocked ? 'region' : 'dialog'}
      aria-label="Pro-разбор партии"
      tabIndex={-1}
      ref={panel}
    >
      <header class="header">
        <button
          type="button"
          class="coach-button"
          aria-expanded={isMenuOpen}
          title="Тренер и стиль речи"
          onClick={() => setMenuOpen(!isMenuOpen)}
        >
          <img src={coach.avatarDataUrl} alt="" />
          {coach.nameRu} <span aria-hidden="true">▾</span>
        </button>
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
        {isSpeechSupported() && (
          <button
            type="button"
            class="icon-button"
            aria-label="Озвучка"
            title="Озвучка комментариев"
            aria-pressed={voice}
            onClick={() => {
              if (voice) stopSpeaking();
              setVoice(!voice);
              writeSetting('voice', !voice);
            }}
          >
            {voice ? '🔊' : '🔇'}
          </button>
        )}
        {onOpenSite && game && (
          <button
            type="button"
            class="icon-button"
            aria-label="Открыть полный разбор"
            title="Открыть полный разбор на весь экран"
            onClick={() => onOpenSite(game)}
          >
            ⛶
          </button>
        )}
        {onClose && (
          <button type="button" class="icon-button" aria-label="Закрыть" onClick={onClose}>
            ×
          </button>
        )}
      </header>

      {isMenuOpen && (
        <CoachMenu
          coaches={coaches}
          choice={{ ...choice, id: coach.id }}
          onChange={(next) => {
            setChoice(next);
            saveChoice(next);
          }}
        />
      )}

      <CoachCard
        coach={coach}
        move={selected}
        clockSec={game?.moves[index]?.clockSec ?? null}
        text={coachText}
      />
      <div class="row">
        <button
          type="button"
          class="button"
          aria-pressed={variationStep !== null}
          disabled={!selected}
          title="Пробел"
          onClick={toggleBest}
        >
          ⭐ Лучший ход
        </button>
        <button
          type="button"
          class="button"
          aria-pressed={isExplaining}
          disabled={!selected}
          title="Клавиша E"
          onClick={() => setExplaining(!isExplaining)}
        >
          💡 Пояснить ход
        </button>
      </div>
      {variationStep !== null && (
        <div class="row variation">
          <button
            type="button"
            class="icon-button"
            aria-label="Шаг варианта назад"
            disabled={variationStep === 0}
            onClick={() => {
              setVariationPlaying(false);
              setVariationStep(variationStep - 1);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            class="button"
            onClick={() => {
              if (variationStep >= lastStep) setVariationStep(0);
              setVariationPlaying(!isVariationPlaying);
            }}
          >
            {isVariationPlaying ? '❚❚ Пауза' : '▶ Показать вариант'}
          </button>
          <button
            type="button"
            class="icon-button"
            aria-label="Шаг варианта вперёд"
            disabled={variationStep >= lastStep}
            onClick={() => {
              setVariationPlaying(false);
              setVariationStep(variationStep + 1);
            }}
          >
            ›
          </button>
          <button type="button" class="button" title="Escape" onClick={closeVariation}>
            ↩ В партию
          </button>
        </div>
      )}

      <div class="scroll">
        {busy && (
          <section class="card">
            <span>
              {stage}: {Math.round(state.progress * 100)}%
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

        {isExplaining && explanation && selected && (
          <ExplainCard
            key={selected.ply}
            explanation={explanation}
            askAi={
              isLlmReady(keys.llm)
                ? () => askCoach(keys.llm, selected, explanation, choice.tone, elo)
                : null
            }
          />
        )}
        {state.findsSaved > 0 && selected === null && (
          <section class="card found">
            <p>
              {plural(state.findsSaved, 'Находка сохранена', 'Находки сохранены', 'Находки сохранены')} в
              коллекцию: {state.findsSaved}
            </p>
          </section>
        )}
        <ProMetricsCard
          move={selected}
          elo={elo}
          message={proMessage(state, selected !== null)}
        />

        {game && (
          <>
            <MoveList
              moves={game.moves}
              analysis={state.moves}
              selectedPly={selectedPly}
              onSelect={setSelectedPly}
            />
            {state.accuracy && (
              <section class="card" aria-label="График партии">
                {state.opening?.nameRu && (
                  <p class="opening">
                    {state.opening.nameRu} <span class="muted">{state.opening.eco}</span>
                  </p>
                )}
                <EvalGraph moves={state.moves} selectedPly={selectedPly} onSelect={setSelectedPly} />
                <div class="row key-moments">
                  <button
                    type="button"
                    class="icon-button"
                    aria-label="Предыдущий ключевой момент"
                    disabled={previousKey === undefined}
                    onClick={() => setSelectedPly(previousKey!)}
                  >
                    ◀
                  </button>
                  <span>Ключевые моменты: {keyPlies.length}</span>
                  <button
                    type="button"
                    class="icon-button"
                    aria-label="Следующий ключевой момент"
                    disabled={nextKey === undefined}
                    onClick={() => setSelectedPly(nextKey!)}
                  >
                    ▶
                  </button>
                </div>
              </section>
            )}
            <Summary
              game={game}
              moves={state.moves}
              accuracy={state.accuracy}
              ratings={state.ratings}
            />
          </>
        )}
        {verdict.allowed && !busy && (
          <div class="row">
            {game && (
              <button type="button" class="button" onClick={() => analyse(game, true)}>
                Пересчитать
              </button>
            )}
            {!isDocked && (
              <button type="button" class="button" onClick={analysePage}>
                Партия со страницы
              </button>
            )}
            {!isDocked && !manual && (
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

        <Settings
          keys={keys}
          onSave={setKeys}
        />
      </div>
      {game && (
        <MoveControls ply={selectedPly} lastPly={game.moves.length} onSelect={setSelectedPly} />
      )}
    </div>
  );
}
