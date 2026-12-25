import { baseName, isInside, joinPath, parentFolder } from '../paths.js';
import { refreshWindows } from '../refresh.js';
import { fileExists, fileReplaced, workspace } from '../workspace/workspace.js';
import { askForName } from './name-input.js';

function renameFile(path, name) {
  const newPath = joinPath(parentFolder(path), name);
  if (newPath === path || fileExists(newPath)) return;

  workspace.files[newPath] = workspace.files[path];
  delete workspace.files[path];

  fileReplaced.emit(path, newPath);
}

export function removePath(path) {
  workspace.folders.delete(path);

  Object.keys(workspace.files)
    .filter((file) => isInside(file, path))
    .forEach((file) => {
      delete workspace.files[file];
      fileReplaced.emit(file, '');
    });

  refreshWindows();
}

export const createFileOperations = (tree, openFile) => ({
  createFile(folder, row) {
    askForName({
      tree,
      row,
      onSubmit(name) {
        const path = joinPath(folder, name);

        workspace.files[path] ??= '';
        openFile(path);
      },
    });
  },

  createFolder(folder, row) {
    askForName({
      tree,
      row,
      onSubmit: (name) => workspace.folders.add(joinPath(folder, name)),
    });
  },

  rename(path, row) {
    askForName({
      tree,
      row,
      initialName: baseName(path),
      onSubmit: (name) => renameFile(path, name),
    });
  },
});
