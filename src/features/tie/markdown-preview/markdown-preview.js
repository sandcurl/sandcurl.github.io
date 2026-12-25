import { escapeHtml, query, queryAll } from '../../../shared/dom.js';
import { onRefresh, refreshWindows } from '../../../shared/refresh.js';
import { workspace } from '../../../shared/workspace/workspace.js';
import { registerCommands } from '../commands/commands.js';
import { openFile } from '../tabs/tabs.js';
import { editor, tieWindow } from '../window/window.js';
import { preview } from './preview-state.js';

const previewElement = query('.mdview', tieWindow);
const switchElement = query('.tview', tieWindow);
const [sourceButton, previewButton] = queryAll('button', switchElement);

const isMarkdown = () => editor.file.endsWith('.md');

function renderBlock(block) {
  const text = escapeHtml(block.replace(/^#+ /, ''))
    .replace(/\n/g, ' ')
    .replace(/`([^`]+)`/g, '<code>$1</code>');

  return block.startsWith('#') ? `<h2>${text}</h2>` : `<p>${text}</p>`;
}

const renderMarkdown = (text) =>
  text
    .trim()
    .split(/\n{2,}/)
    .map(renderBlock)
    .join('');

function setPreview(isVisible) {
  preview.isVisible = isVisible;
  refreshWindows();
}

sourceButton.onclick = () => {
  setPreview(false);
  editor.focusWithoutTouch();
};

previewButton.onclick = () => setPreview(true);

registerCommands({
  markdownPreview() {
    if (isMarkdown()) preview.isVisible = !preview.isVisible;
    else openFile('README.md');
  },
});

onRefresh(() => {
  const showsPreview = isMarkdown() && preview.isVisible;
  const hasFile = editor.file !== '';

  switchElement.hidden = !isMarkdown();
  sourceButton.setAttribute('aria-pressed', String(!showsPreview));
  previewButton.setAttribute('aria-pressed', String(showsPreview));

  editor.element.hidden = showsPreview || !hasFile;
  previewElement.hidden = !showsPreview && hasFile;
  previewElement.innerHTML = hasFile
    ? renderMarkdown(workspace.files[editor.file] ?? '')
    : '<p class="empty">Nothing here</p>';
});
