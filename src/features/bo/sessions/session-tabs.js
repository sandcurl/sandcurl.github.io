import { createElement, escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { isTouchDevice } from '../../../shared/environment.js';
import { createFace, resumeFace } from '../../../shared/eyes/faces.js';
import { navigation } from '../../../shared/navigation.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { updateTabStrip } from '../../../shared/tab-strip.js';
import { showMenu } from '../overlays/overlays.js';
import { boWindow, messageForm, messageInput } from '../window/window.js';
import { exportSession } from './export-session.js';
import { showSessionOptions } from './session-options.js';
import {
  closeSession,
  hasOnlyEmptySession,
  openSession,
  renameSession,
  sessions,
  sessionsChanged,
  startSession,
} from './sessions.js';

const tabBar = query('.chat .btabs', boWindow);

function renderTab(session) {
  const title = escapeHtml(session.title);
  const closeTabButton = html`
    <button class="x" aria-label="Close ${title}">${icons.close}</button>
  `;

  return html`
    <span class="${session === sessions.active && 'sel'}">
      <button title="Double-click to rename">
        <svg class="face" aria-hidden="true"></svg>
        <b>${title}</b>
      </button>
      ${!hasOnlyEmptySession() && closeTabButton}
    </span>
  `;
}

const actionsMarkup = html`
  <div class="r">
    <button class="new" aria-label="New session" title="New session">${icons.plus}</button>
    <s></s>
    <button class="btune" aria-label="Session options" title="Session options">
      ${icons.switches}
    </button>
    <button class="bmore" aria-label="More" title="More">${icons.dots}</button>
  </div>
`;

function startRenaming(session) {
  const tab = queryAll('.tabrow > span', tabBar)[sessions.all.indexOf(session)];
  const input = createElement('input', 'rename');

  const finish = (title) => {
    if (input.isConnected) renameSession(session, title);
  };

  input.value = session.title;
  input.setAttribute('aria-label', 'Session name');
  tab.firstChild.replaceWith(input);

  input.onblur = () => finish(input.value.trim());
  input.onkeydown = (event) => {
    event.stopPropagation();

    if (event.key === 'Enter') finish(input.value.trim());
    if (event.key === 'Escape') finish('');
  };

  input.focus();
  input.select();
}

function showMoreMenu(opener) {
  const session = sessions.active;

  const archiveItem = {
    label: 'Archive',
    icon: icons.archive,
    run: () => closeSession(session),
  };

  showMenu(opener, [
    { label: 'Rename', icon: icons.pencil, run: () => startRenaming(session) },
    { label: 'Export transcript', icon: icons.download, run: () => exportSession(session) },
    ...(hasOnlyEmptySession() ? [] : [archiveItem]),
  ]);
}

export function startSessionAndFocus() {
  startSession();

  const canFocus = navigation.tool === 'bo' && !isTouchDevice;
  if (canFocus) messageInput.focus({ preventScroll: true });
}

function connectTab(tab, session) {
  const [openButton, closeTabButton] = queryAll('button', tab);

  session.tabFace = createFace(query('svg', tab), { mood: session.mood });

  openButton.ondblclick = () => startRenaming(session);
  openButton.onclick = () => {
    if (session !== sessions.active) openSession(session);
  };

  if (closeTabButton) closeTabButton.onclick = () => closeSession(session);
}

function showActiveLog() {
  const { log, welcomeFace, answerFace } = sessions.active;
  const shownLog = query('.chat > .log', boWindow);
  if (shownLog === log) return;

  shownLog?.remove();
  messageForm.before(log);
  log.scrollTop = log.scrollHeight;

  resumeFace(welcomeFace);
  resumeFace(answerFace);
}

sessionsChanged.subscribe(() => {
  const scrollPosition = query('.tabrow', tabBar)?.scrollLeft ?? 0;

  tabBar.innerHTML = html`
    <div class="tabrow">${sessions.all.map(renderTab)}</div>
    ${actionsMarkup}
  `;

  const strip = query('.tabrow', tabBar);
  [...strip.children].forEach((tab, index) => connectTab(tab, sessions.all[index]));
  strip.scrollLeft = scrollPosition;
  updateTabStrip(strip);

  query('.new', tabBar).onclick = startSessionAndFocus;
  query('.btune', tabBar).onclick = (event) => showSessionOptions(event.currentTarget);
  query('.bmore', tabBar).onclick = (event) => showMoreMenu(event.currentTarget);

  showActiveLog();
});
