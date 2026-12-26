import { createElement, escapeHtml, html, query } from '../../../shared/dom.js';
import { clamp } from '../../../shared/numbers.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { boWindow } from '../window/window.js';
import { runTerminalCommand } from './terminal-commands.js';

const VISIBLE_WIDTH = 80;
const VISIBLE_HEIGHT = 40;

const toggleButton = query('.bterm-btn', boWindow);

const terminalMarkup = html`
  <header>
    <span>~/code/sandcurl</span>
    <button class="ib" aria-label="Close terminal">${icons.close}</button>
  </header>
  <div class="out" aria-live="polite"></div>
  <label>
    <span>sandcurl $</span>
    <input aria-label="Terminal" autocomplete="off" autocapitalize="off" spellcheck="false">
  </label>
`;

let terminal = null;

function makeDraggable(handle) {
  handle.onmousedown = (event) => event.preventDefault();

  handle.onpointerdown = (event) => {
    if (event.target.closest('button')) return;
    handle.setPointerCapture(event.pointerId);

    const offsetX = event.clientX - terminal.offsetLeft;
    const offsetY = event.clientY - terminal.offsetTop;

    handle.onpointermove = ({ clientX, clientY }) => {
      const left = clamp(clientX - offsetX, 0, boWindow.clientWidth - VISIBLE_WIDTH);
      const top = clamp(clientY - offsetY, 0, boWindow.clientHeight - VISIBLE_HEIGHT);

      terminal.style.left = `${left}px`;
      terminal.style.top = `${top}px`;
    };

    handle.onpointerup = handle.onpointercancel = () => {
      handle.onpointermove = null;
    };
  };
}

function runInput(input, output) {
  const command = input.value.trim();
  input.value = '';

  if (command === 'clear') {
    output.replaceChildren();
    return;
  }

  const result = runTerminalCommand(command);
  const text = result ? `$ ${command}\n${result}` : `$ ${command}`;

  output.append(createElement('div', '', escapeHtml(text)));
  terminal.scrollTop = terminal.scrollHeight;
  output.scrollTop = output.scrollHeight;
}

function closeTerminal() {
  terminal.remove();
  terminal = null;
  toggleButton.setAttribute('aria-pressed', 'false');
}

function openTerminal() {
  terminal = createElement('div', 'bterm', terminalMarkup);
  toggleButton.setAttribute('aria-pressed', 'true');
  boWindow.append(terminal);

  const header = query('header', terminal);
  const output = query('.out', terminal);
  const input = query('input', terminal);
  const focusInput = () => input.focus({ preventScroll: true });

  makeDraggable(header);
  query('button', header).onclick = closeTerminal;

  input.onkeydown = (event) => {
    if (event.key === 'Enter') runInput(input, output);
  };

  terminal.onclick = () => {
    const hasSelectedText = String(getSelection()) !== '';
    if (!hasSelectedText) focusInput();
  };

  focusInput();
}

toggleButton.onclick = () => {
  if (terminal) closeTerminal();
  else openTerminal();
};
