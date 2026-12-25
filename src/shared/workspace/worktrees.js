import { reopenPageFile } from '../page/page-file.js';
import { createSignal } from '../signal.js';
import { workspace } from './workspace.js';

export const worktrees = {
  current: 'main',
  snapshots: { main: null },
};

export const worktreeSwitched = createSignal();

function takeSnapshot() {
  const { files, committedFiles, folders, agentEdits, unpushedCommits } = workspace;

  return { files, committedFiles, folders, agentEdits, unpushedCommits };
}

function createSnapshot() {
  const { committedFiles } = worktrees.snapshots.main;

  return {
    files: { ...committedFiles },
    committedFiles: { ...committedFiles },
    folders: new Set(),
    agentEdits: [],
    unpushedCommits: 0,
  };
}

export function switchWorktree(name) {
  if (name === worktrees.current) return;

  worktrees.snapshots[worktrees.current] = takeSnapshot();
  Object.assign(workspace, worktrees.snapshots[name] ?? createSnapshot());
  worktrees.current = name;

  worktreeSwitched.emit();
  reopenPageFile();
}
