import { beforeEach, describe, expect, it, vi } from 'vitest';

const engine = { analyse: vi.fn(), dispose: vi.fn() };
vi.mock('../src/core/stockfishWorker', () => ({
  loadEngineFiles: vi.fn(async () => ({})),
  StockfishEngine: { create: vi.fn(async () => engine) },
}));
const maia = { predict: vi.fn() };
const createMaia = vi.fn(async (_signal: AbortSignal) => maia);
vi.mock('../src/core/maiaWorker', () => ({ MaiaEngine: { create: (signal: AbortSignal) => createMaia(signal) } }));

const { AnalysisSession } = await import('../src/core/session');
const { gameFromPgn } = await import('../src/core/game');

const game = gameFromPgn('1. e4 e5');
const line = { depth: 1, multipv: 1, cp: 0, mate: null, pv: ['e2e4'] };

describe('AnalysisSession', () => {
  beforeEach(() => vi.clearAllMocks());

  it('доводит разбор до конца и освобождает движки', async () => {
    engine.analyse.mockResolvedValue([line]);
    maia.predict.mockImplementation(async (queries: unknown[]) => queries.map(() => []));
    const session = new AnalysisSession();
    await session.start(game, { profile: 'fast', lichessToken: '' });
    expect(session.state).toMatchObject({ status: 'done', progress: 1, error: null, notice: null });
    // Сигнал, по которому завершается поток Maia, сработал.
    expect(createMaia.mock.calls[0]![0].aborted).toBe(true);
    expect(session.running).toBe(false);
    expect(engine.dispose).toHaveBeenCalled();
  });

  it('остановка безопасна, даже если подписчик снова вызывает stop()', async () => {
    engine.analyse.mockImplementation(
      ({ signal }: { signal: AbortSignal }) =>
        new Promise((_, reject) => signal.addEventListener('abort', () => reject(new Error('стоп')))),
    );
    const session = new AnalysisSession();
    session.subscribe(() => {
      if (session.state.status === 'stopped') session.stop();
    });
    const run = session.start(game, { profile: 'fast', lichessToken: '' });
    await vi.waitFor(() => expect(session.state.status).toBe('analyzing'));
    session.stop('Идёт партия.');
    await run;
    expect(session.state).toMatchObject({ status: 'stopped', error: 'Идёт партия.' });
    expect(engine.dispose).toHaveBeenCalled();
  });

  it('сбой движка превращается в сообщение, а не в вечную загрузку', async () => {
    engine.analyse.mockRejectedValue(new Error('Движок не отвечает.'));
    const session = new AnalysisSession();
    await session.start(game, { profile: 'fast', lichessToken: '' });
    expect(session.state).toMatchObject({ status: 'error', error: 'Движок не отвечает.' });
    expect(session.running).toBe(false);
  });

  it('без Maia разбор заканчивается с пояснением, а не ошибкой', async () => {
    engine.analyse.mockResolvedValue([line]);
    createMaia.mockRejectedValueOnce(new Error('сеть недоступна'));
    const session = new AnalysisSession();
    await session.start(game, { profile: 'fast', lichessToken: '' });
    expect(session.state).toMatchObject({ status: 'done', error: null, ratings: { white: null } });
    expect(session.state.notice).toBe(
      'Модель «как человек» недоступна: сеть недоступна. Pro-метрик в этом разборе нет.',
    );
  });
});
