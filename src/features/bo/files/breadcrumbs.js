import { escapeHtml, query } from '../../../shared/dom.js';
import { fileIcon } from '../../../shared/icons.js';
import { ancestorFolders, baseName } from '../../../shared/paths.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { onRefresh } from '../../../shared/refresh.js';
import { review } from '../review/review-state.js';
import { boWindow, editor } from '../window/window.js';

const breadcrumbs = query('.bcrumb', boWindow);
const emptyMessage = query('.bempty', boWindow);

const renderFolder = (name) => icons.folder + escapeHtml(name);

function renderBreadcrumbs(path) {
  const folders = ['sandcurl', ...ancestorFolders(path).map(baseName)];
  const file = `${fileIcon(path)}<b>${escapeHtml(baseName(path))}</b>`;

  return [...folders.map(renderFolder), file].join('<i>›</i>');
}

onRefresh(() => {
  const hasFile = editor.file !== '';
  const showsFile = hasFile && !review.isOpen;

  breadcrumbs.innerHTML = renderBreadcrumbs(editor.file);
  breadcrumbs.hidden = !showsFile;
  editor.element.hidden = !showsFile;
  emptyMessage.hidden = review.isOpen || hasFile;
});
