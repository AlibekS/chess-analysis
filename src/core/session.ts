import { FairPlayError } from '../adapters/fairPlayGuard';
import { analyzeGame } from './gameAnalyzer';
import { loadEngineFiles, StockfishEngine } from './stockfishWorker';
import type { DepthProfile, EngineMoveAnalysis, GameRecord, SideAccuracy } from './types';

export type SessionStatus = 'idle' | 'loading' | 'analyzing' | 'done' | 'stopped' | 'error';

export interface SessionState {
  status: SessionStatus;
  game: GameRecord | null;
  moves: (EngineMoveAnalysis | null)[];
  accuracy: SideAccuracy | null;
  /** 0..1: загрузка движка или доля проверенных позиций. */
  progress: number;
  error: string | null;
}

const IDLE: SessionState = {
  status: 'idle',
  game: null,
  moves: [],
  accuracy: null,
  progress: 0,
  error: null,
};

/** Несколько однопоточных движков считают разные участки партии. SharedArrayBuffer не нужен. */
export function engineCount(cores: number, positions: number): number {
  return Math.max(1, Math.min(6, cores - 1, Math.ceil(positions / 4)));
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

  async start(game: GameRecord, profile: DepthProfile): Promise<void> {
    this.stop();
    const controller = new AbortController();
    this.controller = controller;
    const { signal } = controller;
    const patch = (change: Partial<SessionState>) => {
      if (this.controller === controller) this.patch(change);
    };
    this.patch({ ...IDLE, status: 'loading', game, moves: game.moves.map(() => null) });

    const engines: StockfishEngine[] = [];
    try {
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
      const { moves, accuracy } = await analyzeGame(game, engines, {
        profile,
        signal,
        onProgress: (done, total, partial) => patch({ progress: done / total, moves: partial }),
      });
      patch({ status: 'done', progress: 1, moves, accuracy });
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
