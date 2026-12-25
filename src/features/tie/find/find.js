import { query } from '../../../shared/dom.js';
import { registerCommands, registerDialogCommands } from '../commands/commands.js';
import { wordAtCursor } from '../commands/editing-commands.js';
import { editor, tieWindow } from '../window/window.js';

const findBar = query('.tfind', tieWindow);
const input = query('input', findBar);
const resultCount = query('span', findBar);
const { textarea } = editor;

function findMatches(searchText) {
  const text = textarea.value.toLowerCase();
  const matches = [];
  if (!searchText) return matches;

  let position = text.indexOf(searchText);

  while (position >= 0) {
    matches.push(position);
    position = text.indexOf(searchText, position + searchText.length);
  }

  return matches;
}

function selectNextMatch(searchText) {
  const matches = findMatches(searchText);
  if (!matches.length) return { current: 0, total: 0 };

  const nextIndex = matches.findIndex((position) => position >= textarea.selectionEnd);
  const index = Math.max(0, nextIndex);
  const start = matches[index];

  textarea.setSelectionRange(start, start + searchText.length);
  editor.paint();
  query('.ln.cur', editor.element)?.scrollIntoView({ block: 'nearest' });

  return { current: index + 1, total: matches.length };
}

function describeResult({ current, total }) {
  if (!input.value) return '';

  return total ? `${current} of ${total}` : '0 results';
}

function findNext() {
  const result = selectNextMatch(input.value.toLowerCase());

  resultCount.textContent = describeResult(result);
}

function openFindBar() {
  findBar.hidden = false;
  input.focus({ preventScroll: true });
  input.select();
}

function closeFindBar() {
  findBar.hidden = true;
  editor.focus();
}

input.oninput = () => {
  textarea.setSelectionRange(0, 0);
  findNext();
};

input.onkeydown = (event) => {
  if (event.key === 'Enter') {
    event.preventDefault();
    findNext();
  }

  if (event.key === 'Escape') {
    event.stopPropagation();
    closeFindBar();
  }
};

query('.fnext', findBar).onclick = findNext;
query('.fclose', findBar).onclick = closeFindBar;

registerDialogCommands({ find: openFindBar });

registerCommands({
  nextMatch: () => selectNextMatch(wordAtCursor().toLowerCase()),
});
