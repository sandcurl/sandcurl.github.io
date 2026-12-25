import { escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { fileIcon, icons } from '../../../shared/icons.js';
import {
  ancestorFolders,
  baseName,
  folderContents,
  joinPath,
  parentFolder,
} from '../../../shared/paths.js';
import { onRefresh } from '../../../shared/refresh.js';
import { listPaths } from '../../../shared/workspace/workspace.js';
import { explorerOptions } from '../explorer/explorer-options.js';
import { revealFolder } from '../explorer/explorer.js';
import { SEPARATOR } from '../menu-bar/menus.js';
import { closePopup, popup, showMenu } from '../popup/popup.js';
import { openFile } from '../tabs/tabs.js';
import { editor, positionInWindow, tieWindow } from '../window/window.js';

const WINDOW_MARGIN = 8;

const breadcrumbs = query('.crumb', tieWindow);

const folderName = (folder) => escapeHtml(baseName(folder) || 'sandcurl');

function folderMenuItems(folder, opener) {
  const { folders, files } = folderContents(listPaths(explorerOptions), folder);

  const backItem = {
    label: `${icons.arrowLeft}Back to ${folderName(parentFolder(folder))}`,
    run: () => showFolderMenu(parentFolder(folder), opener),
  };

  const folderItems = folders.map((name) => ({
    label: `${icons.openFolder}${escapeHtml(name)}`,
    run: () => showFolderMenu(joinPath(folder, name), opener),
  }));

  const fileItems = files.sort().map((name) => {
    const path = joinPath(folder, name);

    return {
      label: `${fileIcon(path)}${escapeHtml(name)}`,
      isSelected: path === editor.file,
      run: () => openFile(path),
    };
  });

  return [...(folder ? [backItem, SEPARATOR] : []), ...folderItems, ...fileItems];
}

function showFolderMenu(folder, opener) {
  const { left, bottom } = positionInWindow(opener);
  const top = bottom + 1;
  const menu = showMenu(folderMenuItems(folder, opener), { left, top, opener });

  menu.classList.add('browse');
  menu.style.top = `${top}px`;
  menu.style.maxHeight = `${tieWindow.clientHeight - top - WINDOW_MARGIN}px`;
}

const renderFolder = (folder) => html`
  <button data-to="${escapeHtml(folder)}" title="Show in explorer">${folderName(folder)}</button>
  <button
    class="sep"
    data-to="${escapeHtml(folder)}"
    aria-haspopup="menu"
    aria-expanded="false"
    aria-label="List ${folderName(folder)}"
  >›</button>
`;

const renderBreadcrumbs = (path) => html`
  ${['', ...ancestorFolders(path)].map(renderFolder)}
  <b>${escapeHtml(baseName(path))}</b>
`;

function toggleFolderMenu(separator) {
  if (popup.opener === separator) closePopup();
  else showFolderMenu(separator.dataset.to, separator);
}

onRefresh(() => {
  breadcrumbs.innerHTML = editor.file && renderBreadcrumbs(editor.file);

  queryAll('button', breadcrumbs).forEach((button) => {
    button.onclick = () => {
      if (button.matches('.sep')) toggleFolderMenu(button);
      else revealFolder(button.dataset.to);
    };
  });
});
