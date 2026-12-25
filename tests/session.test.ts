import { beforeEach, describe, expect, it, vi } from 'vitest';

const engine = { analyse: vi.fn(), dispose: vi.fn() };
vi.mock('../src/core/stockfishWorker', () => ({
  loadEngineFiles: vi.fn(async () => ({})),
  StockfishEngine: { create: vi.fn(async () => engine) },
}));

const { AnalysisSession } = await import('../src/core/session');
const { gameFromPgn } = await import('../src/core/game');

const game = gameFromPgn('1. e4 e5');
const line = { depth: 1, multipv: 1, cp: 0, mate: null, pv: ['e2e4'] };

describe('AnalysisSession', () => {
  beforeEach(() => vi.clearAllMocks());

  it('доводит разбор до конца и освобождает движки', async () => {
    engine.analyse.mockResolvedValue([line]);
    const session = new AnalysisSession();
    await session.start(game, 'fast');
    expect(session.state).toMatchObject({ status: 'done', progress: 1, error: null });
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
    const run = session.start(game, 'fast');
    await vi.waitFor(() => expect(session.state.status).toBe('analyzing'));
    session.stop('Идёт партия.');
    await run;
    expect(session.state).toMatchObject({ status: 'stopped', error: 'Идёт партия.' });
    expect(engine.dispose).toHaveBeenCalled();
  });

  it('сбой движка превращается в сообщение, а не в вечную загрузку', async () => {
    engine.analyse.mockRejectedValue(new Error('Движок не отвечает.'));
    const session = new AnalysisSession();
    await session.start(game, 'fast');
    expect(session.state).toMatchObject({ status: 'error', error: 'Движок не отвечает.' });
    expect(session.running).toBe(false);
  });
});
