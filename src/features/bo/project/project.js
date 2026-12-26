import { query } from '../../../shared/dom.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { onRefresh } from '../../../shared/refresh.js';
import { switchWorktree, worktrees } from '../../../shared/workspace/worktrees.js';
import { SEPARATOR, showMenu } from '../overlays/overlays.js';
import { boWindow } from '../window/window.js';

const ORGANIZATION_URL = 'https://github.com/sandcurl';

const projectButton = query('.bproject', boWindow);
const worktreeButton = query('.bbranch', boWindow);

projectButton.onclick = () =>
  showMenu(projectButton, [
    'Projects',
    { label: 'sandcurl', description: '~/code', isSelected: true },
    SEPARATOR,
    {
      label: 'Clone from GitHub',
      icon: icons.github,
      run: () => open(ORGANIZATION_URL, '_blank', 'noreferrer'),
    },
  ]);

worktreeButton.onclick = () => {
  const names = Object.keys(worktrees.snapshots);

  showMenu(worktreeButton, [
    'Worktrees',
    ...names.map((name) => ({
      label: name,
      isSelected: name === worktrees.current,
      run: () => switchWorktree(name),
    })),
    SEPARATOR,
    {
      label: 'New worktree',
      icon: icons.plus,
      run: () => switchWorktree(`worktree-${names.length}`),
    },
  ]);
};

onRefresh(() => {
  query('b', worktreeButton).textContent = worktrees.current;
});
