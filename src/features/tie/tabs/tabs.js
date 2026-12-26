import { mapKeys } from '../../../shared/collections.js';
import { createElement, escapeHtml, html, query } from '../../../shared/dom.js';
import { fileIcon, problemBadge } from '../../../shared/icons.js';
import { editorRequested, toolWindowOpened } from '../../../shared/navigation.js';
import { isTouchDevice } from '../../../shared/environment.js';
import { problemsIn } from '../../../shared/page/page-problems.js';
import { page } from '../../../shared/page/page.js';
import { baseName } from '../../../shared/paths.js';
import { onRefresh, refreshWindows } from '../../../shared/refresh.js';
import { updateTabStrip } from '../../../shared/tab-strip.js';
import {
  changedFiles,
  fileExists,
  fileReplaced,
  fileStatus,
  pathsMoved,
  workspace,
} from '../../../shared/workspace/workspace.js';
import { worktreeSwitched } from '../../../shared/workspace/worktrees.js';
import { registerCommands } from '../commands/commands.js';
import { preview } from '../markdown-preview/preview-state.js';
import { editor, tieWindow } from '../window/window.js';

export const tabStrip = query('.ttabs', tieWindow);

export const tabs = {
  paths: [workspace.pagePath],
  savedFiles: { ...workspace.files },
};

const withoutDiffExtension = (path) => path.replace(/\.diff$/, '');

export function openFile(path) {
  if (!tabs.paths.includes(path)) tabs.paths.push(path);

  preview.isVisible = true;
  editor.open(path);
  refreshWindows();
  editor.focusWithoutTouch();
}

export function openFileAtLine(path, lineNumber) {
  openFile(path);

  preview.isVisible = false;
  refreshWindows();
  editor.goToLine(lineNumber);
}

export function closeTab(path) {
  const index = tabs.paths.indexOf(path);
  tabs.paths = tabs.paths.filter((tab) => tab !== path);

  if (editor.file === path) editor.open(tabs.paths[Math.max(0, index - 1)] || '');
  refreshWindows();
}

function save() {
  if (fileExists(editor.file)) tabs.savedFiles[editor.file] = workspace.files[editor.file];
}

function showDiff() {
  const isCurrentFileChanged = fileExists(editor.file) && fileStatus(editor.file);
  const path = isCurrentFileChanged ? editor.file : (changedFiles()[0] ?? workspace.pagePath);

  openFile(`${path}.diff`);
}

function createTab(path) {
  const name = escapeHtml(baseName(path));
  const isUnsaved = fileExists(path) && workspace.files[path] !== tabs.savedFiles[path];

  const problemCount = problemsIn(path).size;

  const tab = createElement(
    'span',
    path === editor.file ? 'sel' : '',
    html`
      <button>
        ${fileIcon(withoutDiffExtension(path))}
        ${name}${isUnsaved && '*'}
        ${problemCount > 0 && problemBadge(problemCount)}
      </button>
      <button class="x" aria-label="Close ${name}">×</button>
    `,
  );

  query('button', tab).onclick = () => openFile(path);
  query('.x', tab).onclick = () => closeTab(path);

  return tab;
}

function selectTitleInPageFile() {
  if (isTouchDevice || editor.file !== workspace.pagePath) return;

  editor.focus();

  const titleStart = editor.textarea.value.indexOf(page.title);
  const titleEnd = titleStart + page.title.length;

  if (titleStart > 0) editor.textarea.setSelectionRange(titleEnd, titleEnd);
  editor.paint();
}

registerCommands({
  save,
  showDiff,
  closeTab() {
    if (editor.file) closeTab(editor.file);
  },
});

onRefresh(() => {
  tabStrip.replaceChildren(...tabs.paths.map(createTab));
  updateTabStrip(tabStrip);
});

fileReplaced.subscribe((path, newPath) => {
  tabs.paths = tabs.paths.map((tab) => (tab === path ? newPath : tab)).filter(Boolean);
  if (editor.file !== path) return;

  if (newPath) editor.open(newPath);
  else closeTab(path);
});

pathsMoved.subscribe((toNewPath) => {
  tabs.paths = tabs.paths.map(toNewPath);
  tabs.savedFiles = mapKeys(tabs.savedFiles, toNewPath);
  editor.file = toNewPath(editor.file);
});

worktreeSwitched.subscribe(() => {
  tabs.savedFiles = { ...workspace.files };
  tabs.paths = tabs.paths.filter((path) => fileExists(withoutDiffExtension(path)));

  if (!tabs.paths.includes(editor.file)) editor.file = tabs.paths[0] || '';
});

editorRequested.subscribe(openFileAtLine);

toolWindowOpened.subscribe((tool) => {
  if (tool !== 'tie') return;

  editor.load();
  selectTitleInPageFile();
});
