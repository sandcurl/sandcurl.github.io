import { createElement, html, query } from '../../../shared/dom.js';
import { icons } from '../../../shared/icons.js';
import { clamp } from '../../../shared/numbers.js';
import { registerDialogCommands } from '../commands/commands.js';
import { closePopup, openPopup } from '../popup/popup.js';
import { tieWindow } from '../window/window.js';
import { findResults } from './palette-results.js';

const MAX_RESULTS = 12;

const PREFIX_HINT = [
  '<span>%</span> text',
  '<span>@</span> symbols',
  '<span>&gt;</span> commands',
  '<span>#</span> tabs',
  '<span>:</span> line',
].join('  ');

const paletteMarkup = html`
  <label>
    ${icons.command}
    <input aria-label="Go to file" autocomplete="off" spellcheck="false">
  </label>
  <hr>
  <div role="listbox"></div>
  <p class="hint">${PREFIX_HINT}</p>
`;

export function openPalette(initialQuery = '') {
  const palette = openPopup('pop pal', paletteMarkup);
  const input = query('input', palette);
  const list = query('div', palette);
  let selectedIndex = 0;

  const createResult = ({ label, run }, index) => {
    const button = createElement('button', index === selectedIndex ? 'sel' : '', label);

    button.onclick = () => {
      if (!run) {
        input.focus();
        return;
      }

      closePopup();
      run();
    };

    return button;
  };

  const showResults = () => {
    const results = findResults(input.value).slice(0, MAX_RESULTS);
    selectedIndex = clamp(selectedIndex, 0, results.length - 1);

    list.replaceChildren(...results.map(createResult));
    if (!results.length) list.append(createElement('p', '', 'Nothing here'));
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

  input.value = initialQuery;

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

  showResults();
  tieWindow.append(palette);
  input.focus({ preventScroll: true });
}

registerDialogCommands({
  commandPalette: () => openPalette('>'),
  goToFile: () => openPalette(''),
  goToLine: () => openPalette(':'),
});
