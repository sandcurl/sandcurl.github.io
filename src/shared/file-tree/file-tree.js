import { escapeHtml, html, queryAll } from '../dom.js';
import { fileIcon, icons } from '../icons.js';
import { baseName, folderContents, joinPath } from '../paths.js';
import { refreshWindows } from '../refresh.js';
import { fileStatus, listPaths } from '../workspace/workspace.js';

function toggleFolder(collapsedFolders, folder) {
  if (!collapsedFolders.delete(folder)) collapsedFolders.add(folder);

  refreshWindows();
}

function renderFile(path, depth, { currentFile, showsStatus }) {
  const status = fileStatus(path);
  const statusClass = status.toLowerCase();

  return html`
    <button
      style="--d:${depth}"
      data-f="${escapeHtml(path)}"
      aria-current="${String(path === currentFile)}"
    >
      ${fileIcon(path)}
      <span class="${statusClass}">${escapeHtml(baseName(path))}</span>
      ${status && showsStatus && `<em class="${statusClass}">${status}</em>`}
    </button>
  `;
}

function renderFolder(path, depth, isOpen) {
  return html`
    <button
      class="dir"
      style="--d:${depth}"
      data-d="${escapeHtml(path)}"
      aria-expanded="${String(isOpen)}"
    >
      ${isOpen ? icons.chevronDown : icons.chevronRight}
      ${escapeHtml(baseName(path))}
    </button>
  `;
}

export function renderFileTree(host, options) {
  const { collapsedFolders, filter = '', hidden, ignored, onOpen, onContextMenu } = options;
  const searchText = filter.trim().toLowerCase();

  const paths = listPaths({ hidden, ignored }).filter((path) =>
    baseName(path.replace(/\/$/, '')).toLowerCase().includes(searchText),
  );

  const renderLevel = (parent, depth) => {
    const { folders, files } = folderContents(paths, parent);

    const folderRows = folders.map((name) => {
      const path = joinPath(parent, name);
      const isOpen = searchText !== '' || !collapsedFolders.has(path);

      return renderFolder(path, depth, isOpen) + (isOpen ? renderLevel(path, depth + 1) : '');
    });

    const fileRows = files
      .sort((first, second) => first.localeCompare(second))
      .map((name) => renderFile(joinPath(parent, name), depth, options));

    return [...folderRows, ...fileRows].join('');
  };

  host.innerHTML = renderLevel('', 0) || '<p class="empty">Nothing here</p>';

  queryAll('[data-f]', host).forEach((row) => {
    row.onclick = () => onOpen(row.dataset.f);
  });

  queryAll('[data-d]', host).forEach((row) => {
    row.onclick = () => toggleFolder(collapsedFolders, row.dataset.d);
  });

  host.oncontextmenu = (event) => {
    event.preventDefault();

    const row = event.target.closest('button');
    const path = row?.dataset.f || row?.dataset.d || '';

    onContextMenu({ event, row, path, isFolder: !row?.dataset.f });
  };
}
