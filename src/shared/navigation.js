import { closeTopOverlay } from './escape-key.js';
import { filmLayout } from './environment.js';
import { queryAll } from './dom.js';
import { TOOL_IDS } from './page/page.js';
import { createSignal } from './signal.js';

const TITLES = {
  '': 'Sandcurl: a small developer tools studio',
  tie: 'tie — a mouse-driven code editor for your terminal',
  polypary: 'Polypary — your code as a graph, in the order it runs',
  bo: 'Bo — an editor when you want one, and an agent when you don’t',
  goblin: 'Goblin — cut the tokens your agent needs to write Go',
};

export const navigation = { tool: '' };

export const leavingTool = createSignal();
export const toolChanged = createSignal();
export const toolWindowOpened = createSignal();
export const editorRequested = createSignal();

function toolFromAddress() {
  const segment = location.pathname.replace(/^\/+|\/+$/g, '');
  if (TOOL_IDS.includes(segment)) return segment;

  const anchor = location.hash.slice(1);
  if (TOOL_IDS.includes(anchor)) return anchor;

  return document.body.dataset.tool || '';
}

function updateAddress(tool, addToHistory) {
  const path = tool ? `/${tool}/` : '/';
  if (location.pathname === path && !location.hash) return;

  const method = addToHistory ? 'pushState' : 'replaceState';
  history[method](null, '', path);
}

function showWindow(tool) {
  document.body.classList.toggle('on', !!tool);

  queryAll('.win').forEach((toolWindow) => {
    const isOpen = toolWindow.id === `w-${tool}`;

    toolWindow.classList.toggle('show', isOpen);
    if (!isOpen) toolWindow.classList.remove('wide');
  });
}

export function openTool(tool, { addToHistory = true } = {}) {
  leavingTool.emit();

  const previousTool = navigation.tool;
  navigation.tool = tool;

  showWindow(tool);
  document.title = TITLES[tool];
  updateAddress(tool, addToHistory);
  toolChanged.emit(tool, previousTool);

  if (!filmLayout.matches) toolWindowOpened.emit(tool);
}

export const closeTool = () => openTool('');

export function openInEditor(path, lineNumber) {
  openTool('tie');
  editorRequested.emit(path, lineNumber);
}

function connectWindowControls() {
  queryAll('.shut, .min').forEach((button) => {
    button.onclick = closeTool;
  });

  queryAll('.zoom-win').forEach((button) => {
    button.onclick = () => button.closest('.win').classList.toggle('wide');
  });
}

export function startNavigation() {
  connectWindowControls();

  addEventListener('popstate', () => {
    const tool = toolFromAddress();
    if (tool !== navigation.tool) openTool(tool, { addToHistory: false });
  });

  addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || closeTopOverlay()) return;
    if (navigation.tool) closeTool();
  });

  filmLayout.onchange = () => openTool(navigation.tool, { addToHistory: false });

  const initialTool = toolFromAddress();
  if (initialTool) openTool(initialTool, { addToHistory: false });
}
