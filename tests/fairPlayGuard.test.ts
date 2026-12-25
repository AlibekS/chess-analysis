import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { PageEvidence } from '../src/adapters/fairPlayGuard';
import { evaluateFairPlay } from '../src/adapters/fairPlayGuard';
import { parsePage } from '../src/adapters/chesscomPage';

const evidence = (path: string, change: Partial<PageEvidence> = {}): PageEvidence => ({
  isChessCom: true,
  page: parsePage(path),
  serverStatus: 'unknown',
  hasActiveControls: false,
  activeInOtherTab: false,
  result: '*',
  hasGameOverModal: false,
  ...change,
});

describe('evaluateFairPlay', () => {
  it('вне Chess.com анализ разрешён', () => {
    expect(evaluateFairPlay(evidence('/', { isChessCom: false })).code).toBe('standalone');
  });

  it.each(['/home', '/play/online', '/play/computer', '/game/123', '/game/live/123', '/game/daily/9'])(
    'без подтверждения завершения запрещён: %s',
    (path) => expect(evaluateFairPlay(evidence(path)).allowed).toBe(false),
  );

  it('идущая партия сильнее любых подтверждений', () => {
    for (const path of ['/game/live/123', '/analysis', '/analysis/game/live/123', '/play/online']) {
      const verdict = evaluateFairPlay(
        evidence(path, {
          hasActiveControls: true,
          serverStatus: 'finished',
          result: '1-0',
          hasGameOverModal: true,
        }),
      );
      expect(verdict).toMatchObject({ allowed: false, code: 'active-game' });
    }
  });

  it('сервер говорит «партия идёт»: запрет, даже если на странице есть результат', () => {
    for (const path of ['/game/daily/5', '/analysis/game/daily/5']) {
      expect(
        evaluateFairPlay(evidence(path, { serverStatus: 'active', result: '1-0' })).code,
      ).toBe('active-game');
    }
  });

  it('пока сервер не ответил, анализ закрыт', () => {
    for (const path of ['/game/live/5', '/analysis/game/live/5']) {
      expect(
        evaluateFairPlay(evidence(path, { serverStatus: 'pending', result: '1-0' })).code,
      ).toBe('checking');
    }
  });

  it('партия в другой вкладке закрывает и доску анализа', () => {
    expect(evaluateFairPlay(evidence('/analysis', { activeInOtherTab: true }))).toMatchObject({
      allowed: false,
      code: 'active-game-other-tab',
    });
  });

  it('разрешён для завершённой партии и доски анализа', () => {
    expect(evaluateFairPlay(evidence('/game/live/1', { serverStatus: 'finished' })).allowed).toBe(true);
    expect(evaluateFairPlay(evidence('/game/1', { result: '0-1' })).allowed).toBe(true);
    expect(evaluateFairPlay(evidence('/play/computer', { hasGameOverModal: true })).allowed).toBe(true);
    expect(evaluateFairPlay(evidence('/analysis')).allowed).toBe(true);
    expect(evaluateFairPlay(evidence('/ru/analysis')).allowed).toBe(true);
  });

  it('результат на посторонней странице ничего не разрешает', () => {
    expect(evaluateFairPlay(evidence('/home', { result: '1-0' })).allowed).toBe(false);
  });
});

describe('parsePage', () => {
  it.each([
    ['/game/live/12', 'game', 'live', '12'],
    ['/game/12', 'game', 'live', '12'],
    ['/ru/game/daily/7', 'game', 'daily', '7'],
    ['/live/game/12', 'game', 'live', '12'],
    ['/analysis/game/live/12/review', 'analysis', 'live', '12'],
  ])('%s', (path, kind, type, id) => {
    expect(parsePage(path)).toEqual({ kind, game: { type, id } });
  });
  it('страницы без партии', () => {
    expect(parsePage('/analysis')).toEqual({ kind: 'analysis', game: null });
    expect(parsePage('/play/online')).toEqual({ kind: 'play', game: null });
    expect(parsePage('/analysis-tips')).toEqual({ kind: 'other', game: null });
  });
});

describe('guard на живой странице', () => {
  beforeEach(() => {
    vi.resetModules();
    vi.unstubAllGlobals();
    localStorage.clear();
    document.body.innerHTML = '';
  });

  const visit = async (path: string) => {
    (window as unknown as { happyDOM: { setURL(url: string): void } }).happyDOM.setURL(
      `https://www.chess.com${path}`,
    );
    return import('../src/adapters/fairPlayGuard');
  };
  const serverSays = (isFinished: boolean) => {
    const fetchMock = vi.fn(async () =>
      Response.json({
        game: { isFinished, moveList: 'mC', pgnHeaders: { Result: isFinished ? '1-0' : '*' } },
      }),
    );
    vi.stubGlobal('fetch', fetchMock);
    return fetchMock;
  };

  it('assertAnalysisAllowed бросает во время партии и не опрашивает сервер', async () => {
    const guard = await visit('/game/live/100');
    const fetchMock = serverSays(false);
    document.body.innerHTML = '<button data-cy="resign-button-with-confirmation"></button>';
    expect(guard.pollFairPlay().code).toBe('active-game');
    expect(() => guard.assertAnalysisAllowed()).toThrow(guard.FairPlayError);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('открывается только после ответа сервера о завершении', async () => {
    const guard = await visit('/game/live/101');
    serverSays(true);
    expect(guard.pollFairPlay().code).toBe('checking');
    await vi.waitFor(() => expect(guard.getVerdict().code).toBe('finished'));
    expect(() => guard.assertAnalysisAllowed()).not.toThrow();
  });

  it('остаётся закрытым, если сервер сообщает об идущей партии', async () => {
    const guard = await visit('/analysis/game/daily/102');
    serverSays(false);
    guard.pollFairPlay();
    await vi.waitFor(() => expect(guard.getVerdict().code).toBe('active-game'));
  });

  it('партия в одной вкладке блокирует другую и снимает блокировку в конце', async () => {
    const playing = await visit('/play/online');
    document.body.innerHTML = '<div class="resign-button-component"></div>';
    playing.pollFairPlay();

    vi.resetModules();
    document.body.innerHTML = '';
    const analysing = await visit('/analysis');
    expect(analysing.getVerdict().code).toBe('active-game-other-tab');

    playing.pollFairPlay();
    expect(analysing.getVerdict().code).toBe('analysis-page');
  });

  it('движок не создаётся, пока анализ запрещён', async () => {
    const workerSpy = vi.fn();
    vi.stubGlobal('Worker', workerSpy);
    await visit('/play/online');
    const { StockfishEngine, loadEngineFiles } = await import('../src/core/stockfishWorker');
    await expect(loadEngineFiles()).rejects.toThrow('Завершение партии не подтверждено');
    await expect(
      StockfishEngine.create({ js: new ArrayBuffer(0), wasm: new ArrayBuffer(0) }),
    ).rejects.toThrow('Завершение партии не подтверждено');
    expect(workerSpy).not.toHaveBeenCalled();
  });
});
