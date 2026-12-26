import { escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { fileIcon } from '../../../shared/icons.js';
import { refreshEverything } from '../../../shared/page/page-file.js';
import { baseName } from '../../../shared/paths.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { onRefresh, refreshWindows } from '../../../shared/refresh.js';
import { wait } from '../../../shared/timing.js';
import { countChanges } from '../../../shared/workspace/diff.js';
import { changedFiles, fileStatus, workspace } from '../../../shared/workspace/workspace.js';
import { worktrees } from '../../../shared/workspace/worktrees.js';
import { closeCard, showCard } from '../overlays/overlays.js';
import { openReview, review } from '../review/review-state.js';
import { boWindow } from '../window/window.js';

const PUSH_DURATION = 1100;
const PUSHED_NOTICE_DURATION = 1600;

const PUSH_LABELS = {
  pushing: `${icons.arrowUp}Pushing`,
  pushed: `${icons.check}Pushed`,
};

const changesButton = query('.count', boWindow);

let pushState = '';

function setPushState(state) {
  pushState = state;
  refreshWindows();
}

async function push() {
  closeCard();
  setPushState('pushing');
  await wait(PUSH_DURATION);

  workspace.unpushedCommits = 0;
  setPushState('pushed');
  await wait(PUSHED_NOTICE_DURATION);

  setPushState('');
}

function commit(paths) {
  paths.forEach((path) => {
    workspace.committedFiles[path] = workspace.files[path];
  });

  if (paths.includes(workspace.pagePath)) workspace.agentEdits = [];
  workspace.unpushedCommits++;
  review.isOpen = false;

  closeCard();
  refreshEverything();
}

function showPushCard() {
  const card = showCard(
    changesButton,
    html`
      <div class="ctop"><b>1 commit on ${escapeHtml(worktrees.current)}</b></div>
      <button class="rbtn hi wide">${icons.arrowUp}Push</button>
    `,
    'commit',
  );

  if (card) query('.rbtn', card).onclick = push;
}

function renderChangedFile(path) {
  const { added, removed } = countChanges(path);
  const status = fileStatus(path);
  const name = escapeHtml(baseName(path));

  return html`
    <label>
      <input type="checkbox" checked value="${escapeHtml(path)}" aria-label="Include ${name}">
      <em class="${status.toLowerCase()}">${status}</em>
      ${fileIcon(path)}
      <span>${name}</span>
      <small><i class="g">+${added}</i> <i class="r">−${removed}</i></small>
    </label>
  `;
}

function showCommitCard(paths) {
  const card = showCard(
    changesButton,
    html`
      <div class="ctop">
        <b>Changes</b>
        <button class="all">Review all changes</button>
      </div>
      ${paths.map(renderChangedFile)}
      <input class="field" aria-label="Commit message" placeholder="Commit message">
      <div class="cend">
        <button class="rbtn">Commit</button>
        <button class="rbtn hi">Commit &amp; Push</button>
      </div>
    `,
    'commit',
  );
  if (!card) return;

  const [commitButton, commitAndPushButton] = queryAll('.cend .rbtn', card);

  const commitSelected = () => {
    const paths = queryAll('[type=checkbox]:checked', card).map((checkbox) => checkbox.value);
    if (paths.length) commit(paths);

    return paths.length > 0;
  };

  commitButton.onclick = commitSelected;
  commitAndPushButton.onclick = () => {
    if (commitSelected()) push();
  };

  query('.all', card).onclick = () => {
    closeCard();
    openReview();
  };
}

function describeChanges() {
  const count = changedFiles().length;

  if (pushState) return PUSH_LABELS[pushState];
  if (count) return `${count} change${count > 1 ? 's' : ''}`;
  if (workspace.unpushedCommits) return `${icons.arrowUp}${workspace.unpushedCommits} to push`;

  return `${icons.check}Clean`;
}

changesButton.onclick = () => {
  const paths = changedFiles();

  if (paths.length) showCommitCard(paths);
  else if (workspace.unpushedCommits) showPushCard();
};

onRefresh(() => {
  const hasWork = changedFiles().length > 0 || workspace.unpushedCommits > 0;

  changesButton.innerHTML = describeChanges();
  changesButton.disabled = pushState !== '' || !hasWork;
});
