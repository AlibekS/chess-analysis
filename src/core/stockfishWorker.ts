import { assertAnalysisAllowed } from '../adapters/fairPlayGuard';
import { loadBinary, type RemoteBinary } from './binaryLoader';
import { LineCollector, parseInfoLine, type UciLine } from './uci';

/** Stockfish 19 Lite, однопоточная сборка nmrugg/stockfish.js v19.0.2 (GPL-3.0). */
const mirrors = (name: string) => [
  `https://github.com/nmrugg/stockfish.js/releases/download/v19.0.2/${name}`,
  // jsDelivr этот пакет не раздаёт (лимит 150 МБ), поэтому запасная копия лежит в репозитории.
  `https://raw.githubusercontent.com/AlibekS/chess-analysis/main/assets/engine/${name}`,
];

export const ENGINE_JS: RemoteBinary = {
  name: 'stockfish-19-lite-single.js',
  size: 28_360,
  sha256: '2ecba87750dc4dbd47085c1975610980f0cedba87ebab2e47a91f43ba5c3404c',
  urls: mirrors('stockfish-19-lite-single.js'),
};

export const ENGINE_WASM: RemoteBinary = {
  name: 'stockfish-19-lite-single.wasm',
  size: 1_845_971,
  sha256: 'ee4f115bdb2d32cadf96cada104a05b5ec257d7ad6f57582190b49bc71f096de',
  urls: mirrors('stockfish-19-lite-single.wasm'),
};

export const MULTI_PV = 3;
const HASH_MB = 32;
const INIT_TIMEOUT_MS = 30_000;
const STOP_GRACE_MS = 10_000;

/**
 * Код движка сам запрашивает .wasm через fetch. Внутри Blob-воркера действует CSP страницы,
 * поэтому подменяем fetch: байты приходят из основного потока первым сообщением.
 */
const WORKER_PRELUDE = `(() => {
  let deliver;
  const wasm = new Promise((resolve) => { deliver = resolve; });
  self.addEventListener('message', function onWasm(event) {
    if (!event.data || !event.data.cpcWasm) return;
    event.stopImmediatePropagation();
    self.removeEventListener('message', onWasm);
    deliver(event.data.cpcWasm);
  });
  self.fetch = () => wasm.then((bytes) =>
    new Response(bytes, { headers: { 'Content-Type': 'application/wasm' } }));
})();
`;

export interface EngineFiles {
  js: ArrayBuffer;
  wasm: ArrayBuffer;
}

export async function loadEngineFiles(onProgress?: (fraction: number) => void): Promise<EngineFiles> {
  assertAnalysisAllowed();
  const [js, wasm] = await Promise.all([
    loadBinary(ENGINE_JS),
    loadBinary(ENGINE_WASM, onProgress),
  ]);
  return { js, wasm };
}

export interface SearchRequest {
  initialFen: string;
  /** Ходы от начальной позиции: движок должен видеть повторения. */
  movesUci: string[];
  depth: number;
  movetimeMs: number;
  signal: AbortSignal;
  /** Ограничить поиск этими ходами (не больше MULTI_PV, иначе часть останется без оценки). */
  searchMoves?: string[];
}

export function abortError(): DOMException {
  return new DOMException('Анализ остановлен.', 'AbortError');
}

/** Один однопоточный движок с последовательной очередью запросов. */
export class StockfishEngine {
  private queue: Promise<unknown> = Promise.resolve();
  private onLine: (line: string) => void = () => {};
  private readonly failure: Promise<never>;
  private fail!: (error: Error) => void;

  private constructor(private readonly worker: Worker) {
    this.failure = new Promise((_, reject) => {
      this.fail = reject;
    });
    this.failure.catch(() => undefined);
    worker.onmessage = (event: MessageEvent<unknown>) => {
      if (typeof event.data === 'string') this.onLine(event.data);
    };
    worker.onerror = (event) => {
      event.preventDefault();
      this.fail(new Error(`Сбой движка Stockfish${event.message ? `: ${event.message}` : '.'}`));
    };
  }

  static async create(files: EngineFiles): Promise<StockfishEngine> {
    assertAnalysisAllowed();
    const url = URL.createObjectURL(
      new Blob([WORKER_PRELUDE, files.js], { type: 'text/javascript' }),
    );
    let engine: StockfishEngine;
    try {
      engine = new StockfishEngine(new Worker(url));
    } catch {
      URL.revokeObjectURL(url);
      throw new Error('Браузер не разрешил запустить движок в фоновом потоке.');
    }
    try {
      engine.worker.postMessage({ cpcWasm: files.wasm });
      engine.send('uci');
      engine.send(`setoption name Hash value ${HASH_MB}`);
      engine.send(`setoption name MultiPV value ${MULTI_PV}`);
      engine.send('ucinewgame');
      engine.send('isready');
      await engine.waitFor((line) => line === 'readyok', INIT_TIMEOUT_MS);
      return engine;
    } catch (error) {
      engine.dispose();
      throw error;
    } finally {
      URL.revokeObjectURL(url);
    }
  }

  /** Ставит позицию в очередь и возвращает линии MultiPV с точки зрения ходящей стороны. */
  analyse(request: SearchRequest): Promise<UciLine[]> {
    const task = this.queue.then(() => this.search(request));
    this.queue = task.catch(() => undefined);
    return task;
  }

  dispose(): void {
    this.fail(abortError());
    this.worker.terminate();
  }

  private send(command: string): void {
    this.worker.postMessage(command);
  }

  private async search(request: SearchRequest): Promise<UciLine[]> {
    if (request.signal.aborted) throw abortError();
    // Проверка перед каждой позицией: партия могла начаться уже во время разбора.
    assertAnalysisAllowed();

    const collector = new LineCollector();
    const stop = () => this.send('stop');
    request.signal.addEventListener('abort', stop, { once: true });
    try {
      const moves = request.movesUci.length ? ` moves ${request.movesUci.join(' ')}` : '';
      this.send(`position fen ${request.initialFen}${moves}`);
      const only = request.searchMoves?.length ? ` searchmoves ${request.searchMoves.join(' ')}` : '';
      this.send(`go depth ${request.depth} movetime ${request.movetimeMs}${only}`);
      await this.waitFor((line) => {
        const info = parseInfoLine(line);
        if (info) collector.add(info);
        return line.startsWith('bestmove');
      }, request.movetimeMs + STOP_GRACE_MS);
    } finally {
      request.signal.removeEventListener('abort', stop);
    }
    if (request.signal.aborted) throw abortError();
    const lines = collector.result();
    if (lines.length === 0) throw new Error('Движок не вернул оценку позиции.');
    return lines;
  }

  private async waitFor(done: (line: string) => boolean, timeoutMs: number): Promise<void> {
    let timer: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([
        this.failure,
        new Promise<void>((resolve, reject) => {
          this.onLine = (line) => {
            if (done(line)) resolve();
          };
          timer = setTimeout(
            () => reject(new Error('Движок не отвечает. Попробуйте запустить разбор ещё раз.')),
            timeoutMs,
          );
        }),
      ]);
    } finally {
      clearTimeout(timer);
      this.onLine = () => {};
    }
  }
}
