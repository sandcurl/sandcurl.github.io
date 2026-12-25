import { createElement } from '../dom.js';
import { refreshWindows } from '../refresh.js';

function placeInput(input, tree, row) {
  if (!row) {
    tree.prepend(input);
    return;
  }

  row.after(input);
  row.hidden = input.value !== '';
}

function selectNameWithoutExtension(input) {
  const extensionStart = input.value.lastIndexOf('.');

  input.setSelectionRange(0, extensionStart > 0 ? extensionStart : input.value.length);
}

export function askForName({ tree, row, initialName = '', onSubmit }) {
  const input = createElement('input', 'naming');
  let isFinished = false;

  const finish = (isConfirmed) => {
    if (isFinished) return;
    isFinished = true;

    const name = input.value.trim().replace(/^\/+|\/+$/g, '');
    input.remove();

    if (isConfirmed && name) onSubmit(name);
    refreshWindows();
  };

  input.value = initialName;
  input.setAttribute('aria-label', 'Name');
  placeInput(input, tree, row);

  input.onblur = () => finish(true);
  input.onkeydown = (event) => {
    event.stopPropagation();

    if (event.key === 'Escape') finish(false);
    if (event.key === 'Enter') {
      event.preventDefault();
      finish(true);
    }
  };

  input.focus({ preventScroll: true });
  selectNameWithoutExtension(input);
}
