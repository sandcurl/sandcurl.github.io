import { mapKeys, mapSet } from '../collections.js';
import { refreshEverything } from '../page/page-file.js';
import { baseName, isInside, joinPath, parentFolder } from '../paths.js';
import { pathsMoved, workspace } from './workspace.js';
import { worktrees } from './worktrees.js';

const isTaken = (path) =>
  workspace.folders.has(path) || Object.keys(workspace.files).some((file) => isInside(file, path));

function movePathsOf(snapshot, toNewPath) {
  snapshot.files = mapKeys(snapshot.files, toNewPath);
  snapshot.committedFiles = mapKeys(snapshot.committedFiles, toNewPath);
  snapshot.folders = mapSet(snapshot.folders, toNewPath);
}

export function movePath(path, folder) {
  const newPath = joinPath(folder, baseName(path));
  if (isTaken(newPath)) return false;

  const toNewPath = (candidate) =>
    isInside(candidate, path) || candidate === `${path}.diff`
      ? newPath + candidate.slice(path.length)
      : candidate;

  const emptiedFolder = parentFolder(path);
  if (emptiedFolder) workspace.folders.add(emptiedFolder);

  Object.values(worktrees.snapshots)
    .filter(Boolean)
    .forEach((snapshot) => movePathsOf(snapshot, toNewPath));

  movePathsOf(workspace, toNewPath);
  workspace.protectedPaths = workspace.protectedPaths.map(toNewPath);
  workspace.pagePath = toNewPath(workspace.pagePath);
  workspace.graphPath = toNewPath(workspace.graphPath);

  pathsMoved.emit(toNewPath, folder);
  refreshEverything();

  return true;
}
