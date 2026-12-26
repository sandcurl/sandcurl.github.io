import { createElement, escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { onEscape } from '../../../shared/escape-key.js';
import { parentFolder } from '../../../shared/paths.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { fileStatus } from '../../../shared/workspace/workspace.js';
import { findResults } from '../search/search-results.js';
import { boWindow } from '../window/window.js';

const field = query('.find', boWindow);
const panes = query('.bo', boWindow);

let panel = null;

const panelMarkup = html`
  <label>
    ${icons.search}
    <input
      aria-label="Search files"
      placeholder="Go to file, or pick from what the agent touched"
      autocomplete="off"
      spellcheck="false"
    >
  </label>
  <div class="unfold"><div class="hits"></div></div>
`;

function renderFile({ group, icon, title, path }, startsGroup) {
  const status = fileStatus(path);

  return html`
    ${startsGroup && `<p>${group}</p>`}
    <button>
      ${icon}
      <span>${escapeHtml(title)}</span>
      <small>${escapeHtml(parentFolder(path))}</small>
      ${status && `<em class="${status.toLowerCase()}">${status}</em>`}
    </button>
  `;
}

async function close() {
  if (!panel) return;

  const closing = panel;
  const input = query('input', closing);
  panel = null;

  field.setAttribute('aria-expanded', 'false');
  closing.inert = true;
  closing.classList.remove('open');
  input.value = '';
  input.placeholder = field.textContent;

  await Promise.allSettled(
    closing.getAnimations({ subtree: true }).map((animation) => animation.finished),
  );
  closing.remove();
}

function showFiles() {
  const input = query('input', panel);
  const list = query('.hits', panel);
  const files = findResults(input.value, 'Files');
  const rows = files.map((file, index) => renderFile(file, file.group !== files[index - 1]?.group));

  list.innerHTML = rows.join('') || `<p>No files match "${escapeHtml(input.value)}"</p>`;

  queryAll('button', list).forEach((button, index) => {
    button.onclick = () => {
      close();
      files[index].run();
    };
  });
}

function open() {
  const fieldBox = field.getBoundingClientRect();
  const panesBox = panes.getBoundingClientRect();

  panel = createElement('div', 'goto', panelMarkup);
  panel.style.left = `${fieldBox.left - panesBox.left}px`;
  panel.style.top = `${fieldBox.top - panesBox.top}px`;
  panel.style.setProperty('--field-width', `${fieldBox.width}px`);
  panes.append(panel);
  showFiles();

  const input = query('input', panel);

  input.oninput = showFiles;
  input.onkeydown = (event) => {
    if (event.key === 'Enter') query('.hits button', panel)?.click();
  };
  input.onblur = () => {
    if (document.activeElement !== input) close();
  };

  query('.hits', panel).onmousedown = (event) => event.preventDefault();

  field.setAttribute('aria-expanded', 'true');
  input.focus({ preventScroll: true });
  panel.classList.add('open');
}

field.onclick = open;

onEscape(() => {
  if (!panel) return false;

  close();
  field.focus({ preventScroll: true });
  return true;
});
