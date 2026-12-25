import type { GameResult } from '../core/types';
import { fetchChessComGame, type ChessComGame } from './chesscomApi';
import {
  hasActiveControls,
  hasGameOverModal,
  isChessComHost,
  parsePage,
  readResult,
  type GameRef,
  type PageInfo,
} from './chesscomPage';

/**
 * FAIR PLAY GUARD.
 *
 * Правило по умолчанию: анализ запрещён. Он разрешается только при подтверждении, что партия
 * завершена, а любой признак идущей партии сильнее любого подтверждения. Одного адреса
 * /game/live/... недостаточно: по нему же открывается и партия, которая ещё идёт.
 */

export type VerdictCode =
  | 'standalone'
  | 'finished'
  | 'analysis-page'
  | 'active-game'
  | 'active-game-other-tab'
  | 'checking'
  | 'not-confirmed';

export interface Verdict {
  allowed: boolean;
  code: VerdictCode;
  messageRu: string;
}

export interface PageEvidence {
  isChessCom: boolean;
  page: PageInfo;
  /** Ответ Chess.com о партии из адреса страницы; unknown: сервер не ответил. */
  serverStatus: 'finished' | 'active' | 'pending' | 'unknown';
  hasActiveControls: boolean;
  activeInOtherTab: boolean;
  result: GameResult;
  hasGameOverModal: boolean;
}

const verdict = (allowed: boolean, code: VerdictCode, messageRu: string): Verdict => ({
  allowed,
  code,
  messageRu,
});

export function evaluateFairPlay(evidence: PageEvidence): Verdict {
  if (!evidence.isChessCom) {
    return verdict(true, 'standalone', 'Анализ доступен.');
  }
  if (evidence.hasActiveControls || (evidence.page.game && evidence.serverStatus === 'active')) {
    return verdict(false, 'active-game', 'Идёт партия. Разбор откроется, когда она закончится.');
  }
  if (evidence.activeInOtherTab) {
    return verdict(
      false,
      'active-game-other-tab',
      'В другой вкладке идёт партия. Разбор откроется, когда она закончится.',
    );
  }
  if (evidence.page.game) {
    if (evidence.serverStatus === 'finished') {
      return verdict(true, 'finished', 'Партия завершена.');
    }
    if (evidence.serverStatus === 'pending') {
      return verdict(false, 'checking', 'Проверяю, завершена ли партия.');
    }
  }
  if (evidence.page.kind === 'analysis') {
    return verdict(true, 'analysis-page', 'Открыта доска анализа.');
  }
  const onBoardPage = evidence.page.kind === 'game' || evidence.page.kind === 'play';
  if (onBoardPage && (evidence.result !== '*' || evidence.hasGameOverModal)) {
    return verdict(true, 'finished', 'Партия завершена.');
  }
  return verdict(
    false,
    'not-confirmed',
    'Завершение партии не подтверждено. Откройте завершённую партию или доску анализа.',
  );
}

export class FairPlayError extends Error {
  override name = 'FairPlayError';
  constructor(readonly verdict: Verdict) {
    super(verdict.messageRu);
  }
}

// --- Статус партии на сервере -------------------------------------------------

/** Пока признаков конца партии нет, сервер спрашиваем редко. */
const RECHECK_IDLE_MS = 30_000;
const RECHECK_ENDED_MS = 3_000;

interface ServerEntry {
  status: PageEvidence['serverStatus'];
  checkedAt: number;
  loading: boolean;
  game: ChessComGame | null;
}

const serverEntries = new Map<string, ServerEntry>();
const keyOf = (ref: GameRef) => `${ref.type}/${ref.id}`;

/** Запрашивает статус партии. «Завершена» окончательно, остальные ответы перепроверяются. */
export async function refreshServerStatus(ref: GameRef, looksFinished = false): Promise<void> {
  const known = serverEntries.get(keyOf(ref));
  if (known?.loading || known?.status === 'finished') return;
  if (known && Date.now() - known.checkedAt < (looksFinished ? RECHECK_ENDED_MS : RECHECK_IDLE_MS)) {
    return;
  }

  const entry: ServerEntry = known ?? { status: 'pending', checkedAt: 0, loading: true, game: null };
  entry.loading = true;
  serverEntries.set(keyOf(ref), entry);
  const game = await fetchChessComGame(ref);
  entry.loading = false;
  entry.checkedAt = Date.now();
  if (game) {
    entry.game = game;
    entry.status = game.finished ? 'finished' : 'active';
  } else if (entry.status === 'pending') {
    // Сбой сети не отменяет уже полученного ответа «партия идёт».
    entry.status = 'unknown';
  }
}

export function finishedServerGame(ref: GameRef): ChessComGame | null {
  const entry = serverEntries.get(keyOf(ref));
  return entry?.status === 'finished' ? entry.game : null;
}

// --- Партия в другой вкладке ----------------------------------------------------

const ACTIVE_KEY = 'cpc:active-game';
/** Фоновые вкладки браузер будит не чаще раза в минуту, поэтому запас больше минуты. */
const ACTIVE_TTL_MS = 90_000;
const tabId = Math.random().toString(36).slice(2);

interface ActiveMark {
  tab: string;
  at: number;
}

function readActiveMark(): ActiveMark | null {
  try {
    return JSON.parse(localStorage.getItem(ACTIVE_KEY) ?? 'null') as ActiveMark | null;
  } catch {
    return null;
  }
}

function writeActiveMark(active: boolean): void {
  try {
    if (active) {
      localStorage.setItem(ACTIVE_KEY, JSON.stringify({ tab: tabId, at: Date.now() }));
    } else if (readActiveMark()?.tab === tabId) {
      localStorage.removeItem(ACTIVE_KEY);
    }
  } catch {
    // Без localStorage остаётся проверка текущей вкладки.
  }
}

// --- Публичный интерфейс ----------------------------------------------------------

function collectEvidence(): PageEvidence {
  const page = parsePage(location.pathname);
  const mark = readActiveMark();
  return {
    isChessCom: isChessComHost(location.hostname),
    page,
    serverStatus: page.game ? (serverEntries.get(keyOf(page.game))?.status ?? 'pending') : 'unknown',
    hasActiveControls: hasActiveControls(document),
    activeInOtherTab: mark !== null && mark.tab !== tabId && Date.now() - mark.at < ACTIVE_TTL_MS,
    result: readResult(document),
    hasGameOverModal: hasGameOverModal(document),
  };
}

/** Текущее решение по странице. */
export function getVerdict(): Verdict {
  return evaluateFairPlay(collectEvidence());
}

/** Обязательная проверка перед любым обращением к движку. */
export function assertAnalysisAllowed(): void {
  const current = getVerdict();
  if (!current.allowed) throw new FairPlayError(current);
}

/** Периодический шаг: обновляет статус на сервере и сообщает другим вкладкам об идущей партии. */
export function pollFairPlay(): Verdict {
  const { isChessCom, page, ...evidence } = collectEvidence();
  // Во время собственной партии к серверу не обращаемся вовсе.
  if (isChessCom && page.game && !evidence.hasActiveControls) {
    void refreshServerStatus(page.game, evidence.result !== '*' || evidence.hasGameOverModal);
  }
  const current = getVerdict();
  writeActiveMark(current.code === 'active-game');
  return current;
}

export function releaseActiveMark(): void {
  writeActiveMark(false);
}
