import { assertAnalysisAllowed, FairPlayError } from '../adapters/fairPlayGuard';
import { analyzeGame } from './gameAnalyzer';
import { gameIdOf, saveFinds, saveReview, type StoredReview } from './library';
import { LichessExplorer } from './lichessExplorer';
import { MaiaEngine } from './maiaWorker';
import { findOpening, type Opening } from './openingBook';
import { analyzePro } from './proAnalyzer';
import { loadEngineFiles, StockfishEngine } from './stockfishWorker';
import { getReview } from './storage';
import type { AnalyzedMove, BySide, DepthProfile, EngineMoveAnalysis, GameRecord } from './types';

export type SessionStatus =
  | 'idle'
  | 'loading'
  | 'analyzing'
  | 'loading-maia'
  | 'pro'
  | 'done'
  | 'stopped'
  | 'error';

export interface StartOptions {
  profile: DepthProfile;
  /** Личный токен Lichess для статистики дебютов; пустая строка отключает источник. */
  lichessToken: string;
  /** Чьи блестящие ходы сохранять в коллекцию; null: ничьи. */
  ownSide?: 'w' | 'b' | null;
  /** Посчитать заново, даже если разбор есть в истории. */
  recompute?: boolean;
}

export interface SessionState {
  status: SessionStatus;
  game: GameRecord | null;
  opening: Opening | null;
  /** Глубина, с которой посчитан показанный разбор. */
  profile: DepthProfile;
  moves: (AnalyzedMove | null)[];
  accuracy: BySide | null;
  /** Рейтинг* за партию. */
  ratings: BySide | null;
  /** 0..1: загрузка движка или доля проверенных позиций. */
  progress: number;
  error: string | null;
  /** Разбор закончен, но часть данных недоступна (например, Maia не загрузилась). */
  notice: string | null;
  /** Разбор открыт из истории без пересчёта. */
  isSaved: boolean;
  /** Сколько находок этой партии попало в коллекцию. */
  findsSaved: number;
}

const IDLE: SessionState = {
  status: 'idle',
  game: null,
  opening: null,
  profile: 'standard',
  moves: [],
  accuracy: null,
  ratings: null,
  progress: 0,
  error: null,
  notice: null,
  isSaved: false,
  findsSaved: 0,
};

/** Несколько однопоточных движков считают разные участки партии. SharedArrayBuffer не нужен. */
export function engineCount(cores: number, positions: number): number {
  return Math.max(1, Math.min(6, cores, Math.ceil(positions / 4)));
}

const shown = new WeakMap<EngineMoveAnalysis, AnalyzedMove>();

/**
 * Ход до Pro-прохода. Один и тот же посчитанный ход всегда даёт один и тот же объект: иначе на
 * каждом шаге прогресса интерфейс считал бы его новым и заново говорил, щёлкал и пересчитывал.
 */
function withoutPro(move: EngineMoveAnalysis): AnalyzedMove {
  let result = shown.get(move);
  if (!result) {
    result = { ...move, pro: null };
    shown.set(move, result);
  }
  return result;
}

/** Прерывает ожидание по сигналу; сама загрузка доходит до конца и остаётся в кэше. */
function abortable<T>(promise: Promise<T>, signal: AbortSignal): Promise<T> {
  return new Promise((resolve, reject) => {
    const abort = () => reject(signal.reason as Error);
    if (signal.aborted) abort();
    signal.addEventListener('abort', abort, { once: true });
    promise.then(resolve, reject);
  });
}

/** Состояние одного разбора: запуск, прогресс, отмена. */
export class AnalysisSession {
  state: SessionState = IDLE;
  private readonly listeners = new Set<() => void>();
  private controller: AbortController | null = null;

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  get running(): boolean {
    return this.controller !== null;
  }

  async start(
    game: GameRecord,
    { profile, lichessToken, ownSide = null, recompute = false }: StartOptions,
  ): Promise<void> {
    this.stop();
    const controller = new AbortController();
    this.controller = controller;
    const { signal } = controller;
    const patch = (change: Partial<SessionState>) => {
      if (this.controller === controller) this.patch(change);
    };
    const opening = findOpening(game);
    this.patch({ ...IDLE, status: 'loading', game, opening, profile, moves: game.moves.map(() => null) });

    const engines: StockfishEngine[] = [];
    const id = gameIdOf(game);
    try {
      assertAnalysisAllowed();
      const saved = recompute ? undefined : await getReview(id).catch(() => undefined);
      signal.throwIfAborted();
      if (saved) {
        const { moves, accuracy, ratings } = saved;
        patch({ status: 'done', progress: 1, moves, accuracy, ratings, profile: saved.profile, isSaved: true });
        patch({ findsSaved: await saveFinds(saved, ownSide).catch(() => 0) });
        return;
      }

      // Maia грузится параллельно со Stockfish и не задерживает его; завершается по signal.
      let maiaProgress = 0;
      const maiaLoading = MaiaEngine.create(signal, (progress) => {
        maiaProgress = progress;
        if (this.state.status === 'loading-maia') patch({ progress });
      });
      maiaLoading.catch(() => undefined);
      const files = await loadEngineFiles((progress) => patch({ progress }));
      signal.throwIfAborted();
      const count = engineCount(navigator.hardwareConcurrency || 2, game.moves.length + 1);
      const created = await Promise.allSettled(
        Array.from({ length: count }, () => StockfishEngine.create(files)),
      );
      for (const item of created) if (item.status === 'fulfilled') engines.push(item.value);
      // Хватит и одного: на слабом устройстве часть движков может не запуститься.
      if (engines.length === 0) throw (created[0] as PromiseRejectedResult).reason;
      signal.throwIfAborted();

      patch({ status: 'analyzing', progress: 0 });
      const base = await analyzeGame(game, engines, {
        profile,
        signal,
        onProgress: (done, total, partial) =>
          patch({
            progress: done / total,
            moves: partial.map((move) => move && withoutPro(move)),
          }),
      });
      patch({
        status: 'loading-maia',
        progress: maiaProgress,
        accuracy: base.accuracy,
        moves: base.moves.map(withoutPro),
      });

      let notice: string | null = null;
      const maia = await abortable(maiaLoading, signal).catch((error: Error) => {
        if (signal.aborted || error instanceof FairPlayError) throw error;
        notice = `Модель «как человек» недоступна: ${error.message.replace(/\.?$/, ".")} Pro-метрик в этом разборе нет.`;
        return null;
      });
      const explorer = lichessToken ? new LichessExplorer(lichessToken) : null;
      patch({ status: 'pro', progress: 0 });
      const pro = await analyzePro(game, base, engines, {
        profile,
        signal,
        opening,
        human: maia,
        explorer,
        onProgress: (progress) => patch({ progress }),
      });
      patch({ status: 'done', progress: 1, ...pro, notice: notice ?? explorer?.problem ?? null });
      // Разбор без Maia не запоминаем: в следующий раз он может получиться полным.
      if (maia) {
        const review: StoredReview = {
          id,
          savedAt: Date.now(),
          profile,
          game,
          opening,
          accuracy: base.accuracy,
          ...pro,
        };
        patch({ findsSaved: await saveReview(review, ownSide).catch(() => 0) });
      }
    } catch (error) {
      if (signal.aborted) patch({ status: 'stopped' });
      else if (error instanceof FairPlayError) patch({ status: 'stopped', error: error.message });
      else patch({ status: 'error', error: (error as Error).message });
    } finally {
      controller.abort();
      engines.forEach((engine) => engine.dispose());
      if (this.controller === controller) this.controller = null;
    }
  }

  /** Останавливает расчёт; уже посчитанные ходы остаются на экране. */
  stop(reason: string | null = null): void {
    const { controller } = this;
    if (!controller) return;
    // Сначала сброс, потом оповещение: подписчики могут снова вызвать stop().
    this.controller = null;
    controller.abort();
    this.patch({ status: 'stopped', error: reason });
  }

  reset(): void {
    this.stop();
    this.patch(IDLE);
  }

  private patch(change: Partial<SessionState>): void {
    this.state = { ...this.state, ...change };
    this.listeners.forEach((listener) => listener());
  }
}
