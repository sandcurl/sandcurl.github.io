import { escapeHtml, html, query } from '../../../shared/dom.js';
import { fileIcon, icons } from '../../../shared/icons.js';
import { pageProblems } from '../../../shared/page/page-problems.js';
import { baseName } from '../../../shared/paths.js';
import { onRefresh } from '../../../shared/refresh.js';
import { changedFiles, workspace } from '../../../shared/workspace/workspace.js';
import { worktrees } from '../../../shared/workspace/worktrees.js';
import { runCommand } from '../commands/commands.js';
import { editor, tieWindow } from '../window/window.js';
import { copyText, notice } from './notice.js';

const pathButton = query('.where', tieWindow);
const gitButton = query('.git', tieWindow);

const languageServer = '<span class="lsp">· typescript-language-server</span><i></i>';

function renderPath() {
  const path = editor.file;
  if (!path) return '';

  const name = baseName(path);
  const folder = path.slice(0, -name.length);
  const problemCount = path === workspace.pagePath ? pageProblems.size : 0;

  return html`
    ${fileIcon(path)}
    <span>${escapeHtml(folder)}<b>${escapeHtml(name)}</b></span>
    ${problemCount > 0 && `<span class="err">⊗ ${problemCount}</span>`}
  `;
}

function describeChanges() {
  const count = changedFiles().length;
  if (!count) return '';

  return ` › ${count} changed file${count > 1 ? 's' : ''}`;
}

onRefresh(() => {
  const branch = `${icons.branch}${escapeHtml(worktrees.current)}${describeChanges()}`;

  pathButton.innerHTML = notice.text || renderPath();
  gitButton.innerHTML = editor.file.endsWith('.ts') ? branch + languageServer : branch;
});

pathButton.onclick = () => {
  if (editor.file) copyText(editor.file);
};

gitButton.onclick = () => runCommand('showDiff');
