import { pageFileEdited, reloadEditors } from '../code-editor/code-editor.js';
import { refreshWindows } from '../refresh.js';
import { workspace } from '../workspace/workspace.js';
import { formatPage } from './page-format.js';
import { pageProblems } from './page-problems.js';
import { describeProblem, parsePropertyLine } from './page-rules.js';
import { page, pageChanged, restoreInitialPage } from './page.js';

function parseJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

function readPageFile() {
  pageProblems.clear();

  workspace.files[workspace.pagePath].split('\n').forEach((line, index) => {
    const property = parsePropertyLine(line);
    if (!property) return;

    const { name, text, rule } = property;
    const value = parseJson(text);

    if (value !== undefined && rule.isValid(value)) page[name] = value;
    else pageProblems.set(index, describeProblem(line, property));
  });

  pageChanged.emit();
}

export function refreshEverything() {
  reloadEditors();
  refreshWindows();
}

export function writePageFile() {
  workspace.files[workspace.pagePath] = formatPage(page);
  pageProblems.clear();

  pageChanged.emit();
  refreshEverything();
}

export function reopenPageFile() {
  restoreInitialPage();
  readPageFile();
  refreshEverything();
}

export function resetPage() {
  restoreInitialPage();
  workspace.agentEdits = [];
  writePageFile();
}

pageFileEdited.subscribe(readPageFile);
