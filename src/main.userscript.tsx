import { render } from 'preact';
import { captureGame, mountLauncher, showPlyOnBoard } from './adapters/chesscomDom';
import { harvestCoaches } from './adapters/coachHarvester';
import { parsePage, SELECTORS } from './adapters/chesscomPage';
import { getVerdict, pollFairPlay, releaseActiveMark } from './adapters/fairPlayGuard';
import { syncSharedFinds } from './core/library';
import { AnalysisSession } from './core/session';
import { handoffUrl, isSiteHost } from './core/site';
import { connectSite, shareReview } from './core/siteBridge';
import { getCoaches, type StoredCoach } from './core/storage';
import { BoardLayer } from './ui/BoardLayer';
import { LauncherButton, ShadowPanel } from './ui/ShadowPanel';
import styles from './ui/styles.css?inline';

const POLL_MS = 1_000;

function createShadowHost(): { host: HTMLElement; root: ShadowRoot } {
  const host = document.createElement('div');
  const root = host.attachShadow({ mode: 'open' });
  // Конструируемые стили не попадают под запрет inline-стилей в CSP.
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(styles);
  root.adoptedStyleSheets = [sheet];
  // Горячие клавиши Chess.com не должны срабатывать при работе в панели.
  for (const type of ['keydown', 'keyup', 'keypress']) {
    host.addEventListener(type, (event) => event.stopPropagation());
  }
  return { host, root };
}

const session = new AnalysisSession();
const launcher = createShadowHost();
const panel = createShadowHost();
panel.host.id = 'chess-pro-coach-panel';

const layerHost = createShadowHost();
layerHost.host.id = 'chess-pro-coach-board';
const boardLayer = new BoardLayer(layerHost.host, layerHost.root);

/** Портреты ищем реже: разметка с тренерами появляется только в их меню. */
const HARVEST_EVERY = 4;
let harvested: StoredCoach[] = [];
let tick = 0;

async function loadCoaches(): Promise<void> {
  harvested = await getCoaches().catch(() => []);
  if (isOpen) renderPanel();
}

let isOpen = false;
let verdict = getVerdict();
let pageKey = '';

/** Партия на странице. Внутренние переходы анализа (вкладки) её не меняют. */
function currentPageKey(): string {
  const page = parsePage(location.pathname);
  return page.game ? page.game.id : page.kind;
}

function renderPanel(): void {
  render(
    isOpen ? (
      <ShadowPanel
        key={pageKey}
        session={session}
        verdict={verdict}
        capture={captureGame}
        onShowPly={(game, ply) => {
          // Вставленной вручную партии на доске страницы нет.
          if (game.source !== 'pgn' && getVerdict().allowed) showPlyOnBoard(ply, game.moves.length);
        }}
        harvested={harvested}
        onScene={(scene) => boardLayer.show(getVerdict().allowed ? scene : null)}
        bottomSide={bottomSide}
        onOpenSite={(game) => {
          shareReview(session.state);
          window.open(handoffUrl(game, bottomSide() ?? 'w'), '_blank', 'noopener');
        }}
        onClose={close}
      />
    ) : null,
    panel.root,
  );
}

function bottomSide(): 'w' | 'b' | null {
  const board = document.querySelector(SELECTORS.board);
  return board && (board.classList.contains('flipped') ? 'b' : 'w');
}

function open(): void {
  isOpen = true;
  document.body.append(panel.host);
  update();
}

function close(): void {
  isOpen = false;
  session.stop();
  renderPanel();
  panel.host.remove();
}

function update(): void {
  verdict = pollFairPlay();
  if (!verdict.allowed) {
    // Началась новая партия: прошлый разбор закрываем целиком. На /play у партий нет номера в
    // адресе, и иначе после реванша на экране осталась бы прошлая.
    const isNewGame = verdict.code === 'active-game' || parsePage(location.pathname).kind === 'play';
    if (!isNewGame) session.stop(verdict.messageRu);
    else if (session.state.status !== 'idle') session.reset();
    // Подсказки на доске во время партии недопустимы так же, как и сам анализ.
    boardLayer.show(null);
  }

  const key = currentPageKey();
  if (key !== pageKey) {
    pageKey = key;
    session.reset();
  }
  mountLauncher(launcher.host, verdict.allowed && !isOpen);
  tick += 1;
  if (tick % HARVEST_EVERY === 0) {
    void harvestCoaches().then((changed) => (changed ? loadCoaches() : undefined));
  }
  if (isOpen) {
    boardLayer.refresh();
    if (!panel.host.isConnected) document.body.append(panel.host);
    renderPanel();
  }
}

function startOnChessCom(): void {
  render(<LauncherButton onOpen={open} />, launcher.root);
  update();
  void loadCoaches();
  void syncSharedFinds().catch(() => undefined);
  // Движок сам прерывает расчёт при начале партии: панель должна показать это без ожидания таймера.
  session.subscribe(() => {
    if (session.state.status === 'stopped') update();
  });
  setInterval(update, POLL_MS);
  window.addEventListener('pagehide', releaseActiveMark);
}

// На сайте разбора скрипт нужен только для обмена данными с Chess.com.
if (isSiteHost()) void connectSite();
else startOnChessCom();
