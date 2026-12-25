import { queryAll } from '../../../shared/dom.js';
import { baseName, isInside, parentFolder } from '../../../shared/paths.js';
import { refreshWindows } from '../../../shared/refresh.js';
import { movePath } from '../../../shared/workspace/move-path.js';
import { showNotice } from '../status-bar/notice.js';
import { startDrag } from '../window/drag.js';
import { positionInWindow, tieWindow } from '../window/window.js';
import { fileTree } from './explorer.js';

const NO_FOLDER = null;
const ROOT_FOLDER = '';
const GHOST_OFFSET = 12;

const pathOf = (row) => row.dataset.f || row.dataset.d;

const isInFolder = (path, folder) => folder === ROOT_FOLDER || isInside(path, folder);

function folderBelow(element) {
  const row = element?.closest('.tree button');
  if (row) return row.dataset.d || parentFolder(row.dataset.f);

  const isOverSidebar = element?.closest('.side') && !element.closest('.menus');
  return isOverSidebar ? ROOT_FOLDER : NO_FOLDER;
}

function findDropFolder(path, element) {
  const folder = folderBelow(element);
  if (folder === NO_FOLDER) return NO_FOLDER;

  const isAlreadyThere = folder === parentFolder(path);
  const isInsideItself = isInside(folder, path);

  return isAlreadyThere || isInsideItself ? NO_FOLDER : folder;
}

function markRows(draggedPath, dropFolder) {
  queryAll('button', fileTree).forEach((row) => {
    const path = pathOf(row);

    row.classList.toggle('gone', isInside(path, draggedPath));
    row.classList.toggle('band', dropFolder !== NO_FOLDER && isInFolder(path, dropFolder));
  });
}

function moveGhost(ghost, event) {
  if (!ghost.isConnected) tieWindow.append(ghost);

  const tree = positionInWindow(fileTree);
  const pointerTop = event.clientY - tieWindow.getBoundingClientRect().top;

  ghost.style.left = `${tree.left}px`;
  ghost.style.width = `${tree.width}px`;
  ghost.style.top = `${pointerTop + GHOST_OFFSET}px`;
}

function dropInto(path, folder) {
  const isMoved = movePath(path, folder);

  if (!isMoved) showNotice(`${baseName(path)} already exists there`);
}

fileTree.addEventListener('pointerdown', (event) => {
  const row = event.target.closest('button');
  if (event.button !== 0 || !row) return;

  const path = pathOf(row);
  const ghost = row.cloneNode(true);
  let dropFolder = NO_FOLDER;

  ghost.classList.add('ghost');

  startDrag(event, {
    onMove(moveEvent, elementBelow) {
      dropFolder = findDropFolder(path, elementBelow);
      markRows(path, dropFolder);
      moveGhost(ghost, moveEvent);
    },

    onEnd({ isDropped }) {
      ghost.remove();

      if (isDropped && dropFolder !== NO_FOLDER) dropInto(path, dropFolder);
      else refreshWindows();
    },
  });
});
