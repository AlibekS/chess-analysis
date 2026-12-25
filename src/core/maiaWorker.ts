import { assertAnalysisAllowed } from '../adapters/fairPlayGuard';
import { loadBinary, type RemoteBinary } from './binaryLoader';
import MaiaScript from './maia.worker?worker&inline';
import {
  encodePosition,
  legalProbabilities,
  MOVE_LOGITS,
  moveIndex,
  TOKENS_PER_POSITION,
} from './maiaEncoding';
import type { HumanPrediction } from './types';

/** Maia-3 5M (CSSLab, AGPL-3.0) в ONNX: внутри npm-пакета maia3-js. */
export const MAIA_MODEL: RemoteBinary = {
  name: 'maia3_5m.onnx',
  size: 22_550_022,
  sha256: 'f7bd01b3e41dceb5e93eb9f4c61e9c4db8b35411effd1d8c984b006cd74bb804',
  urls: ['https://cdn.jsdelivr.net/npm/maia3-js@0.2.0/models/maia3_5m.onnx'],
};

/** Версия обязана совпадать с onnxruntime-web в package.json. */
export const ORT_WASM: RemoteBinary = {
  name: 'ort-wasm-simd-threaded.wasm',
  size: 14_848_852,
  sha256: '4b884c203b0fa48d057be3332c65513ff85aa3c5bddd6946acc0fab7ecda001d',
  urls: ['https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/ort-wasm-simd-threaded.wasm'],
};

export type MaiaRequest =
  | { type: 'init'; id: number; wasm: ArrayBuffer; model: ArrayBuffer }
  | { type: 'run'; id: number; tokens: Float32Array; selfElo: number[]; oppoElo: number[] };

export interface MaiaReply {
  id: number;
  logits: Float32Array | null;
  error?: string;
}

export interface HumanQuery {
  /** Позиции партии от старой к новой, оцениваемая последней. */
  fens: string[];
  legalMoves: { uci: string; san: string }[];
  selfElo: number;
  oppoElo: number;
}

const BATCH_SIZE = 8;
const REPLY_TIMEOUT_MS = 60_000;
const MIN_ELO = 600;
const MAX_ELO = 2600;
const clampElo = (elo: number) => Math.round(Math.min(MAX_ELO, Math.max(MIN_ELO, elo)));

type Pending = { resolve: (reply: MaiaReply) => void; reject: (error: Error) => void };
type WithoutId<T> = T extends unknown ? Omit<T, 'id'> : never;

/** Человеческая модель в отдельном потоке: вероятности ходов для заданного рейтинга. */
export class MaiaEngine {
  private readonly pending = new Map<number, Pending>();
  private nextId = 1;
  private failure: Error | null = null;

  private constructor(private readonly worker: Worker) {
    worker.onmessage = ({ data }: MessageEvent<MaiaReply>) => {
      const request = this.pending.get(data.id);
      this.pending.delete(data.id);
      if (data.error) request?.reject(new Error(data.error));
      else request?.resolve(data);
    };
    worker.onerror = (event) => {
      event.preventDefault();
      this.fail(new Error(event.message || 'сбой потока Maia'));
    };
  }

  /** По сигналу поток завершается сразу, даже если модель ещё инициализируется. */
  static async create(
    signal: AbortSignal,
    onProgress?: (fraction: number) => void,
  ): Promise<MaiaEngine> {
    assertAnalysisAllowed();
    const loaded = { model: 0, wasm: 0 };
    const report = (file: keyof typeof loaded) => (fraction: number) => {
      loaded[file] = fraction;
      const total = MAIA_MODEL.size + ORT_WASM.size;
      onProgress?.((loaded.model * MAIA_MODEL.size + loaded.wasm * ORT_WASM.size) / total);
    };
    const [model, wasm] = await Promise.all([
      loadBinary(MAIA_MODEL, report('model')),
      loadBinary(ORT_WASM, report('wasm')),
    ]);
    signal.throwIfAborted();
    assertAnalysisAllowed();
    const engine = new MaiaEngine(new MaiaScript());
    signal.addEventListener('abort', () => engine.dispose(), { once: true });
    try {
      await engine.request({ type: 'init', model, wasm }, [model, wasm]);
      return engine;
    } catch (error) {
      engine.dispose();
      throw error;
    }
  }

  async predict(queries: HumanQuery[], signal: AbortSignal): Promise<HumanPrediction[][]> {
    const results: HumanPrediction[][] = [];
    for (let start = 0; start < queries.length; start += BATCH_SIZE) {
      signal.throwIfAborted();
      assertAnalysisAllowed();
      const batch = queries.slice(start, start + BATCH_SIZE);
      const tokens = new Float32Array(batch.length * TOKENS_PER_POSITION);
      batch.forEach((query, i) => {
        encodePosition(
          query.fens,
          tokens.subarray(i * TOKENS_PER_POSITION, (i + 1) * TOKENS_PER_POSITION),
        );
      });
      const { logits } = await this.request(
        {
          type: 'run',
          tokens,
          selfElo: batch.map((query) => clampElo(query.selfElo)),
          oppoElo: batch.map((query) => clampElo(query.oppoElo)),
        },
        [tokens.buffer],
      );
      batch.forEach((query, i) => {
        results.push(decode(query, logits!.subarray(i * MOVE_LOGITS, (i + 1) * MOVE_LOGITS)));
      });
    }
    return results;
  }

  dispose(): void {
    this.fail(new Error('Maia выгружена'));
    this.worker.terminate();
  }

  private request(message: WithoutId<MaiaRequest>, transfer: Transferable[]): Promise<MaiaReply> {
    if (this.failure) return Promise.reject(this.failure);
    const id = this.nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error('Maia не отвечает'));
      }, REPLY_TIMEOUT_MS);
      this.pending.set(id, {
        resolve: (reply) => (clearTimeout(timer), resolve(reply)),
        reject: (error) => (clearTimeout(timer), reject(error)),
      });
      this.worker.postMessage({ ...message, id }, transfer);
    });
  }

  private fail(error: Error): void {
    this.failure = error;
    for (const { reject } of this.pending.values()) reject(error);
    this.pending.clear();
  }
}

function decode({ fens, legalMoves }: HumanQuery, logits: Float32Array): HumanPrediction[] {
  if (legalMoves.length === 0) return [];
  const turn = fens.at(-1)!.split(' ')[1] as 'w' | 'b';
  const probabilities = legalProbabilities(
    logits,
    legalMoves.map((move) => moveIndex(move.uci, turn)),
  );
  return legalMoves
    .map((move, i) => ({ ...move, probability: probabilities[i]!, source: 'maia' as const }))
    .sort((a, b) => b.probability - a.probability);
}
