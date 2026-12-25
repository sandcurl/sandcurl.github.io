import { mapSet } from '../../../shared/collections.js';
import { query } from '../../../shared/dom.js';
import { createFileOperations, removePath } from '../../../shared/file-tree/file-operations.js';
import { renderFileTree } from '../../../shared/file-tree/file-tree.js';
import { icons } from '../../../shared/icons.js';
import { ancestorFolders, parentFolder } from '../../../shared/paths.js';
import { onRefresh, refreshWindows } from '../../../shared/refresh.js';
import { isProtected, listPaths, pathsMoved } from '../../../shared/workspace/workspace.js';
import { openFile } from '../files/open-files.js';
import { SEPARATOR, showMenu } from '../overlays/overlays.js';
import { boWindow, editor } from '../window/window.js';

const fileTree = query('.tree', boWindow);
const filterInput = query('.find input', boWindow);
const foldButton = query('.ffold', boWindow);

const { createFile, createFolder, rename } = createFileOperations(fileTree, openFile);

let collapsedFolders = new Set();

const allFolders = () => [...new Set(listPaths().flatMap(ancestorFolders))];

const areAllCollapsed = () => allFolders().every((folder) => collapsedFolders.has(folder));

function toggleAllFolders() {
  collapsedFolders = new Set(areAllCollapsed() ? [] : allFolders());
  refreshWindows();
}

function showContextMenu({ event, row, path, isFolder }) {
  const folder = isFolder ? path : parentFolder(path);
  const folderRow = isFolder ? row : null;

  const createItems = [
    { label: 'New file', icon: icons.file, run: () => createFile(folder, folderRow) },
    { label: 'New folder', icon: icons.newFolder, run: () => createFolder(folder, folderRow) },
  ];

  const editItems = [
    SEPARATOR,
    {
      label: 'Rename',
      icon: icons.pencil,
      isDisabled: isProtected(path) || isFolder,
      run: () => rename(path, row),
    },
    {
      label: 'Delete',
      icon: icons.trash,
      isDangerous: true,
      isDisabled: isProtected(path),
      run: () => removePath(path),
    },
  ];

  const pointer = { x: event.clientX, y: event.clientY };
  showMenu(pointer, path ? [...createItems, ...editItems] : createItems);
}

function renderFoldButton() {
  const isCollapsed = areAllCollapsed();
  const label = isCollapsed ? 'Expand all' : 'Collapse all';

  foldButton.innerHTML = isCollapsed ? icons.unfold : icons.fold;
  foldButton.title = label;
  foldButton.setAttribute('aria-label', label);
}

filterInput.oninput = refreshWindows;
foldButton.onclick = toggleAllFolders;

onRefresh(() => {
  renderFoldButton();

  renderFileTree(fileTree, {
    collapsedFolders,
    currentFile: editor.file,
    filter: filterInput.value,
    showsStatus: true,
    onOpen: openFile,
    onContextMenu: showContextMenu,
  });
});

pathsMoved.subscribe((toNewPath) => {
  collapsedFolders = mapSet(collapsedFolders, toNewPath);
});
