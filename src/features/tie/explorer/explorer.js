import { mapSet } from '../../../shared/collections.js';
import { query, queryAll } from '../../../shared/dom.js';
import { createFileOperations, removePath } from '../../../shared/file-tree/file-operations.js';
import { renderFileTree } from '../../../shared/file-tree/file-tree.js';
import { problemsIn } from '../../../shared/page/page-problems.js';
import { ancestorFolders, parentFolder } from '../../../shared/paths.js';
import { onRefresh, refreshWindows } from '../../../shared/refresh.js';
import { isProtected, pathsMoved } from '../../../shared/workspace/workspace.js';
import { registerCommands, registerDialogCommands } from '../commands/commands.js';
import { SEPARATOR } from '../menu-bar/menus.js';
import { openPalette } from '../palette/palette.js';
import { closePopup, showMenu } from '../popup/popup.js';
import { copyText } from '../status-bar/notice.js';
import { openFile } from '../tabs/tabs.js';
import { editor, tieWindow } from '../window/window.js';
import { explorerOptions } from './explorer-options.js';

const PROJECT_FOLDER = '~/code/sandcurl';

export const fileTree = query('.tree', tieWindow);

const rootRow = query('.root', tieWindow);
const { createFile, createFolder, rename } = createFileOperations(fileTree, openFile);

function showContextMenu({ event, row, path, isFolder }) {
  const folder = isFolder ? path : parentFolder(path);
  const folderRow = isFolder ? row : null;
  const canRemove = path !== '' && !isProtected(path);
  const canRename = canRemove && !isFolder;
  const windowBox = tieWindow.getBoundingClientRect();

  showMenu(
    [
      { label: 'New File', run: () => createFile(folder, folderRow) },
      { label: 'New Folder', run: () => createFolder(folder, folderRow) },
      SEPARATOR,
      { label: 'Rename', run: canRename && (() => rename(path, row)) },
      { label: 'Delete', run: canRemove && (() => removePath(path)) },
      SEPARATOR,
      { label: 'Find in Folder', run: () => openPalette(folder ? `%${folder}/ ` : '%') },
      SEPARATOR,
      { label: 'Copy Full Path', run: () => copyText(`${PROJECT_FOLDER}/${path}`) },
      { label: 'Copy Relative Path', run: () => copyText(path || '.') },
    ],
    { left: event.clientX - windowBox.x, top: event.clientY - windowBox.y },
  );
}

export function revealFolder(folder) {
  [...ancestorFolders(folder), folder].forEach((path) =>
    explorerOptions.collapsedFolders.delete(path),
  );

  closePopup();
  refreshWindows();

  const folderRows = queryAll('[data-d]', fileTree);
  const row = folderRows.find((candidate) => candidate.dataset.d === folder) ?? rootRow;

  row.classList.add('at');
  row.scrollIntoView({ block: 'nearest' });
}

registerDialogCommands({
  newFile: () => createFile(''),
  newFolder: () => createFolder(''),
});

registerCommands({
  hiddenFiles() {
    explorerOptions.hidden = !explorerOptions.hidden;
  },

  ignoredFiles() {
    explorerOptions.ignored = !explorerOptions.ignored;
  },
});

onRefresh(() => {
  rootRow.classList.remove('at');

  renderFileTree(fileTree, {
    ...explorerOptions,
    currentFile: editor.file,
    countProblems: (path) => problemsIn(path).size,
    onOpen: openFile,
    onContextMenu: showContextMenu,
  });
});

pathsMoved.subscribe((toNewPath, destinationFolder) => {
  explorerOptions.collapsedFolders = mapSet(explorerOptions.collapsedFolders, toNewPath);
  explorerOptions.collapsedFolders.delete(destinationFolder);
});
