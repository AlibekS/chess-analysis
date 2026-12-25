import { render } from 'preact';
import { captureGame, mountLauncher, showPlyOnBoard } from './adapters/chesscomDom';
import { parsePage } from './adapters/chesscomPage';
import { getVerdict, pollFairPlay, releaseActiveMark } from './adapters/fairPlayGuard';
import { AnalysisSession } from './core/session';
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
        onClose={close}
      />
    ) : null,
    panel.root,
  );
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
  if (!verdict.allowed && session.running) session.stop(verdict.messageRu);

  const key = currentPageKey();
  if (key !== pageKey) {
    pageKey = key;
    session.reset();
  }
  mountLauncher(launcher.host, verdict.allowed && !isOpen);
  if (isOpen) {
    if (!panel.host.isConnected) document.body.append(panel.host);
    renderPanel();
  }
}

render(<LauncherButton onOpen={open} />, launcher.root);
update();
// Движок сам прерывает расчёт при начале партии: панель должна показать это без ожидания таймера.
session.subscribe(() => {
  if (session.state.status === 'stopped') update();
});
setInterval(update, POLL_MS);
window.addEventListener('pagehide', releaseActiveMark);
