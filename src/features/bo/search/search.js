import { highlight } from '../../../shared/code-editor/highlight.js';
import { escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { fileIcon } from '../../../shared/icons.js';
import { navigation } from '../../../shared/navigation.js';
import { clamp } from '../../../shared/numbers.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { workspace } from '../../../shared/workspace/workspace.js';
import { closeOverlays, showChoices, showDialog } from '../overlays/overlays.js';
import { boWindow } from '../window/window.js';
import { findResults, SCOPES } from './search-results.js';

const dialogMarkup = html`
  <header>
    ${icons.search}
    <input
      aria-label="Search"
      placeholder="Search files, code, sessions and commands"
      autocomplete="off"
      spellcheck="false"
    >
    <button class="bsel"><span>Everything</span>${icons.chevronDown}</button>
  </header>
  <div>
    <div class="hits" role="listbox"></div>
    <div class="peek"></div>
  </div>
`;

function renderResult(result, isSelected, startsGroup) {
  const { scope, group, icon, title, detail } = result;

  return html`
    ${startsGroup && `<p>${group}</p>`}
    <button class="${isSelected && 'sel'}">
      ${icon}
      <span class="${scope === 'Code' && 'mono'}">${escapeHtml(title)}</span>
      <small>${escapeHtml(detail)}</small>
    </button>
  `;
}

function renderPreview({ path, lineNumber }) {
  const lines = workspace.files[path].split('\n').map(
    (line, index) => html`
      <div class="${index + 1 === lineNumber && 'hit'}">
        <i>${index + 1}</i>
        ${highlight(line) || ' '}
      </div>
    `,
  );

  return html`
    <header>${fileIcon(path)}<b>${escapeHtml(path)}</b></header>
    <pre>${lines}</pre>
  `;
}

function openSearch() {
  const dialog = showDialog('Search', 'bsearch', dialogMarkup);
  const input = query('input', dialog);
  const scopeButton = query('.bsel', dialog);
  const list = query('.hits', dialog);
  const preview = query('.peek', dialog);

  let scopeIndex = 0;
  let selectedIndex = 0;

  const showPreview = (result) => {
    preview.innerHTML = result?.path ? renderPreview(result) : '';
    query('.hit', preview)?.scrollIntoView({ block: 'nearest' });
  };

  const connectResult = (button, result, index) => {
    button.onclick = () => {
      closeOverlays();
      result.run();
    };

    button.onpointerenter = () => {
      if (selectedIndex === index) return;

      query('.sel', list)?.classList.remove('sel');
      button.classList.add('sel');
      selectedIndex = index;
      showPreview(result);
    };
  };

  const showResults = () => {
    const results = findResults(input.value, SCOPES[scopeIndex]);
    selectedIndex = clamp(selectedIndex, 0, results.length - 1);

    const rows = results.map((result, index) => {
      const startsGroup = result.group !== results[index - 1]?.group;

      return renderResult(result, index === selectedIndex, startsGroup);
    });

    list.innerHTML = rows.join('') || `<p>No results for "${escapeHtml(input.value)}"</p>`;

    queryAll('button', list).forEach((button, index) => {
      connectResult(button, results[index], index);
    });

    query('.sel', list)?.scrollIntoView({ block: 'nearest' });
    showPreview(results[selectedIndex]);
  };

  const moveSelection = (step) => {
    selectedIndex += step;
    showResults();
  };

  const keyActions = {
    Enter: () => query('.sel', list)?.click(),
    ArrowDown: () => moveSelection(1),
    ArrowUp: () => moveSelection(-1),
  };

  input.oninput = () => {
    selectedIndex = 0;
    showResults();
  };

  input.onkeydown = (event) => {
    const action = keyActions[event.key];
    if (!action) return;

    event.preventDefault();
    action();
  };

  scopeButton.onclick = () =>
    showChoices(
      scopeButton,
      SCOPES.map((label) => ({ label })),
      scopeIndex,
      (index) => {
        scopeIndex = index;
        query('span', scopeButton).textContent = SCOPES[index];
        input.focus();
        showResults();
      },
    );

  showResults();
  input.focus({ preventScroll: true });
}

query('.bfind', boWindow).onclick = openSearch;

addEventListener('keydown', (event) => {
  const isShortcut = (event.metaKey || event.ctrlKey) && event.key === 'k';
  if (navigation.tool !== 'bo' || !isShortcut) return;

  event.preventDefault();
  openSearch();
});
