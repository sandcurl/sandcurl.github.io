import { createElement, html } from '../../../shared/dom.js';
import { onEscape } from '../../../shared/escape-key.js';
import { leavingTool } from '../../../shared/navigation.js';
import { clamp } from '../../../shared/numbers.js';
import { tieWindow } from '../window/window.js';

const WINDOW_MARGIN = 8;

export const popup = {
  element: null,
  opener: null,
};

export function closePopup() {
  popup.element?.remove();
  popup.opener?.setAttribute('aria-expanded', 'false');

  popup.element = null;
  popup.opener = null;
}

export function openPopup(className, markup) {
  closePopup();
  popup.element = createElement('div', className, markup);

  return popup.element;
}

function createMenuItem({ label, shortcut = '', isSelected, run }) {
  const button = createElement(
    'button',
    isSelected ? 'sel' : '',
    html`<span>${label}</span><kbd>${shortcut}</kbd>`,
  );

  button.disabled = !run;
  button.onpointerdown = (event) => event.preventDefault();
  button.onclick = () => {
    closePopup();
    run();
  };

  return button;
}

export function showMenu(items, { left, top, opener = null }) {
  const menu = openPopup('pop');

  menu.append(...items.map((item) => (item ? createMenuItem(item) : createElement('hr'))));
  tieWindow.append(menu);

  const furthestLeft = tieWindow.clientWidth - menu.offsetWidth - WINDOW_MARGIN;
  const furthestTop = tieWindow.clientHeight - menu.offsetHeight - WINDOW_MARGIN;

  menu.style.left = `${clamp(left, WINDOW_MARGIN, furthestLeft)}px`;
  menu.style.top = `${clamp(top, WINDOW_MARGIN, furthestTop)}px`;

  popup.opener = opener;
  opener?.setAttribute('aria-expanded', 'true');

  return menu;
}

tieWindow.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.pop,.menus,.crumb')) closePopup();
});

leavingTool.subscribe(closePopup);

onEscape(() => {
  if (!popup.element) return false;

  closePopup();
  return true;
});
