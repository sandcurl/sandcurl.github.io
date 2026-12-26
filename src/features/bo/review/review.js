import { createElement, escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { removePath } from '../../../shared/file-tree/file-operations.js';
import { fileIcon } from '../../../shared/icons.js';
import {
  refreshEverything,
  reopenPageFile,
  writePageFile,
} from '../../../shared/page/page-file.js';
import { formatProperty } from '../../../shared/page/page-format.js';
import { page } from '../../../shared/page/page.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { onRefresh, refreshWindows } from '../../../shared/refresh.js';
import { changedLines, countChanges } from '../../../shared/workspace/diff.js';
import { changedFiles, workspace } from '../../../shared/workspace/workspace.js';
import { reviewPane } from '../window/window.js';
import { addedLine, removedLine } from './diff-lines.js';
import { review } from './review-state.js';

const ANSWER_LABELS = {
  keep: 'Kept',
  undo: 'Undone, file restored',
};

const ACTION_ICONS = {
  keep: icons.check,
  undo: icons.undo,
};

const renderAction = (action, label, className = '') => html`
  <button class="rbtn ${className}" data-act="${action}">${ACTION_ICONS[action]}${label}</button>
`;

function answerEdits(edits, answer) {
  [...edits].reverse().forEach((edit) => {
    edit.answer = answer;
    if (answer === 'undo') page[edit.property] = edit.before;
  });

  if (answer === 'undo') writePageFile();
  else refreshWindows();
}

function connectActions(element, edits) {
  queryAll('[data-act]', element).forEach((button) => {
    button.onclick = () => answerEdits(edits, button.dataset.act);
  });
}

function lineNumberOf(property) {
  const lines = workspace.files[workspace.pagePath].split('\n');

  return lines.findIndex((line) => line.trimStart().startsWith(`${property}:`)) + 1;
}

const renderEditActions = ({ answer }) =>
  answer
    ? `<span>${ANSWER_LABELS[answer]}</span>`
    : renderAction('undo', 'Undo') + renderAction('keep', 'Keep');

function createEditReview(edit) {
  const bar = createElement(
    'div',
    'rbar',
    html`
      Line ${lineNumberOf(edit.property)}
      <div class="r">${renderEditActions(edit)}</div>
    `,
  );

  connectActions(bar, [edit]);
  if (edit.answer) return [bar];

  const removed = removedLine(`  ${formatProperty(edit.property, edit.before)}`);
  const added = addedLine(`  ${formatProperty(edit.property, edit.after)}`);

  return [bar, createElement('div', 'diff', removed + added)];
}

function renderSessionBar(edits, openEdits) {
  const progress = openEdits.length
    ? `${openEdits.length} of ${edits.length} to review`
    : 'All reviewed';

  const actions = html`
    <div class="r">
      ${renderAction('undo', 'Undo all')}
      ${renderAction('keep', 'Keep all', 'hi')}
    </div>
  `;

  return html`
    <div class="rbar">
      <b>This session</b>
      1 file +${edits.length} −${edits.length}
      <span>${progress}</span>
      ${openEdits.length > 0 && actions}
    </div>
  `;
}

function renderAgentEdits() {
  const edits = workspace.agentEdits;
  const openEdits = edits.filter((edit) => !edit.answer);

  reviewPane.innerHTML = html`
    ${renderSessionBar(edits, openEdits)}
    <div class="file">
      <div class="rbar">${fileIcon(workspace.pagePath)}${workspace.pagePath}</div>
    </div>
  `;

  connectActions(reviewPane, openEdits);
  query('.file', reviewPane).append(...edits.flatMap(createEditReview));
}

function undoFile(path) {
  const committedContent = workspace.committedFiles[path];

  if (committedContent === undefined) {
    removePath(path);
    return;
  }

  workspace.files[path] = committedContent;

  if (path === workspace.pagePath) reopenPageFile();
  else refreshEverything();
}

function createFileReview(path) {
  const { added, removed } = countChanges(path);

  const lines = changedLines(path).map(({ sign, text }) =>
    sign === '+' ? addedLine(text) : removedLine(text),
  );

  const element = createElement(
    'div',
    'file',
    html`
      <div class="rbar">
        ${fileIcon(path)}
        ${escapeHtml(path)} +${added} −${removed}
        <div class="r">${renderAction('undo', 'Undo file')}</div>
      </div>
      <div class="diff">${lines}</div>
    `,
  );

  query('[data-act]', element).onclick = () => undoFile(path);

  return element;
}

onRefresh(() => {
  reviewPane.hidden = !review.isOpen;
  if (!review.isOpen) return;

  const hasAgentEdits = workspace.agentEdits.length > 0;
  const editedByHand = changedFiles().filter(
    (path) => path !== workspace.pagePath || !hasAgentEdits,
  );

  if (!hasAgentEdits && !editedByHand.length) {
    reviewPane.innerHTML = '<p class="none">Nothing to review</p>';
    return;
  }

  if (hasAgentEdits) renderAgentEdits();
  else reviewPane.innerHTML = '';

  reviewPane.append(...editedByHand.map(createFileReview));
});
