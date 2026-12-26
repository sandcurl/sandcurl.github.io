import { cursorPosition } from '../../../shared/code-editor/code-editor.js';
import { escapeHtml, html, query } from '../../../shared/dom.js';
import { fileIcon, icons, problemBadge } from '../../../shared/icons.js';
import { problemsIn } from '../../../shared/page/page-problems.js';
import { baseName } from '../../../shared/paths.js';
import { onRefresh } from '../../../shared/refresh.js';
import { changedFiles } from '../../../shared/workspace/workspace.js';
import { worktrees } from '../../../shared/workspace/worktrees.js';
import { registerCommands, runCommand } from '../commands/commands.js';
import { editor, tieWindow } from '../window/window.js';
import { copyText, notice } from './notice.js';

const pathButton = query('.where', tieWindow);
const problemsButton = query('.problems', tieWindow);
const branchButton = query('.git', tieWindow);
const repoState = query('.repo-state', tieWindow);

const languageServer = '<span class="lsp">· typescript-language-server</span><i></i>';

function renderPath() {
  const path = editor.file;
  if (!path) return '';

  const name = baseName(path);
  const folder = path.slice(0, -name.length);

  return html`
    ${fileIcon(path)}
    <span>${escapeHtml(folder)}<b>${escapeHtml(name)}</b></span>
  `;
}

function renderProblems() {
  const count = problemsIn(editor.file).size;
  return count ? problemBadge(count) : '';
}

function describeChanges() {
  const count = changedFiles().length;
  if (!count) return '';

  return `› ${count} changed file${count > 1 ? 's' : ''}`;
}

registerCommands({
  nextProblem() {
    const problems = [...problemsIn(editor.file)];
    const cursor = cursorPosition(editor.textarea);
    const isAfterCursor = ([line, { start }]) =>
      line > cursor.line || (line === cursor.line && start > cursor.column);

    const next = problems.find(isAfterCursor) ?? problems[0];
    if (!next) return;

    const [line, { start }] = next;
    editor.goToLine(line + 1, start);
  },
});

onRefresh(() => {
  pathButton.innerHTML = notice.text || renderPath();
  problemsButton.innerHTML = notice.text ? '' : renderProblems();
  branchButton.innerHTML = `${icons.branch}<span>${escapeHtml(worktrees.current)}</span>`;
  repoState.innerHTML = describeChanges() + (editor.file.endsWith('.ts') ? languageServer : '');
});

pathButton.onclick = () => {
  if (editor.file) copyText(editor.file, 'Copied relative path');
};

problemsButton.onclick = () => runCommand('nextProblem');

branchButton.onclick = () => copyText(worktrees.current, 'Copied branch name');
