import { escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { fileIcon } from '../../../shared/icons.js';
import { baseName } from '../../../shared/paths.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { onRefresh } from '../../../shared/refresh.js';
import { updateTabStrip } from '../../../shared/tab-strip.js';
import { layout, toggleFiles } from '../layout/layout.js';
import { closeReview, review } from '../review/review-state.js';
import { boWindow, editor } from '../window/window.js';
import { closeFile, moveInHistory, openFile, openFiles } from './open-files.js';

const tabBar = query('.edit .btabs', boWindow);

const showFilesButton = html`
  <button class="fshow" aria-label="Show project tree" title="Show project tree">
    ${icons.sidebar}
  </button>
`;

const reviewTab = html`
  <span class="sel">
    <button>${icons.review}Changes</button>
    <button class="x rx" aria-label="Close Changes">${icons.close}</button>
  </span>
`;

function renderNavigation() {
  const isFirst = openFiles.historyIndex <= 0;
  const isLast = openFiles.historyIndex >= openFiles.history.length - 1;

  return html`
    <div class="nav">
      ${!layout.showsFiles && showFilesButton}
      <button class="bback" ${isFirst && 'disabled'} aria-label="Back">${icons.arrowLeft}</button>
      <button class="bfwd" ${isLast && 'disabled'} aria-label="Forward">${icons.arrowRight}</button>
    </div>
  `;
}

function renderTab(path) {
  const name = escapeHtml(baseName(path));
  const isSelected = !review.isOpen && path === editor.file;

  return html`
    <span class="${isSelected && 'sel'}" data-t="${escapeHtml(path)}">
      <button>${fileIcon(path)}${name}</button>
      <button class="x" aria-label="Close ${name}">${icons.close}</button>
    </span>
  `;
}

function connectButtons() {
  query('.bback', tabBar).onclick = () => moveInHistory(-1);
  query('.bfwd', tabBar).onclick = () => moveInHistory(1);

  if (!layout.showsFiles) query('.fshow', tabBar).onclick = () => toggleFiles(true);
  if (review.isOpen) query('.rx', tabBar).onclick = closeReview;

  queryAll('[data-t]', tabBar).forEach((tab) => {
    query('button', tab).onclick = () => openFile(tab.dataset.t);
    query('.x', tab).onclick = () => closeFile(tab.dataset.t);
  });
}

onRefresh(() => {
  const scrollPosition = query('.tabrow', tabBar)?.scrollLeft ?? 0;

  tabBar.innerHTML = html`
    ${renderNavigation()}
    <div class="tabrow">
      ${openFiles.tabs.map(renderTab)}
      ${review.isOpen && reviewTab}
    </div>
  `;

  const strip = query('.tabrow', tabBar);
  strip.scrollLeft = scrollPosition;

  updateTabStrip(strip);
  connectButtons();
});
