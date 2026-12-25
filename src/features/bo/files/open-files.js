import {
  fileExists,
  fileReplaced,
  pathsMoved,
  workspace,
} from '../../../shared/workspace/workspace.js';
import { worktreeSwitched } from '../../../shared/workspace/worktrees.js';
import { refreshWindows } from '../../../shared/refresh.js';
import { layout, setLayout } from '../layout/layout.js';
import { review } from '../review/review-state.js';
import { editor } from '../window/window.js';

export const openFiles = {
  tabs: [workspace.pagePath],
  history: [workspace.pagePath],
  historyIndex: 0,
};

function showFile(path) {
  review.isOpen = false;
  if (layout.name === 'talk') setLayout('both');
  if (!openFiles.tabs.includes(path)) openFiles.tabs.push(path);

  editor.open(path);
}

function addToHistory(path) {
  const { history, historyIndex } = openFiles;
  if (history[historyIndex] === path) return;

  openFiles.history = [...history.slice(0, historyIndex + 1), path];
  openFiles.historyIndex = openFiles.history.length - 1;
}

export function openFile(path) {
  showFile(path);
  addToHistory(path);
  refreshWindows();
}

export function openFileAtLine(path, lineNumber) {
  openFile(path);
  editor.goToLine(lineNumber);
}

export function moveInHistory(step) {
  openFiles.historyIndex += step;
  showFile(openFiles.history[openFiles.historyIndex]);
  refreshWindows();
}

export function closeFile(path) {
  const index = openFiles.tabs.indexOf(path);
  openFiles.tabs = openFiles.tabs.filter((tab) => tab !== path);

  if (editor.file === path) editor.open(openFiles.tabs[Math.max(0, index - 1)] || '');
  refreshWindows();
}

fileReplaced.subscribe((path, newPath) => {
  openFiles.tabs = openFiles.tabs.map((tab) => (tab === path ? newPath : tab)).filter(Boolean);
  if (editor.file !== path) return;

  if (newPath) editor.open(newPath);
  else closeFile(path);
});

pathsMoved.subscribe((toNewPath) => {
  openFiles.tabs = openFiles.tabs.map(toNewPath);
  openFiles.history = openFiles.history.map(toNewPath);
  editor.file = toNewPath(editor.file);
});

worktreeSwitched.subscribe(() => {
  openFiles.tabs = openFiles.tabs.filter(fileExists);

  if (!openFiles.tabs.includes(editor.file)) editor.file = openFiles.tabs[0] || '';
});
