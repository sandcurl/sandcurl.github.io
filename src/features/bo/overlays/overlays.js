import { createElement, escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { onEscape } from '../../../shared/escape-key.js';
import { leavingTool } from '../../../shared/navigation.js';
import { clamp } from '../../../shared/numbers.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { boWindow } from '../window/window.js';

const WINDOW_MARGIN = 8;
const OPENER_GAP = 6;

export const SEPARATOR = null;

export const closeButton = html`
  <button data-shut class="ib" aria-label="Close">${icons.close}</button>
`;

const menu = { element: null, opener: null };
const card = { element: null, opener: null };

let justClosedOpener = null;

function close(overlay) {
  overlay.element?.remove();
  overlay.opener?.setAttribute?.('aria-expanded', 'false');

  overlay.element = null;
  overlay.opener = null;
}

function open(overlay, element, opener, opensUpwards = false) {
  overlay.element = element;
  overlay.opener = opener;

  placeNextTo(opener, element, opensUpwards);
  opener.setAttribute?.('aria-expanded', 'true');
}

export const isMenuOpen = () => menu.element !== null;

export const firstMenuButton = () => query('button', menu.element);

export const closeMenu = () => close(menu);

export const closeCard = () => close(card);

export function closeOverlays() {
  closeMenu();
  closeCard();
  query('.bsheet', boWindow)?.remove();
}

const isPoint = (opener) => !opener.getBoundingClientRect;

const boxOf = (opener) =>
  isPoint(opener)
    ? { left: opener.x, top: opener.y, bottom: opener.y }
    : opener.getBoundingClientRect();

function placeNextTo(opener, element, opensUpwards) {
  boWindow.append(element);

  const windowBox = boWindow.getBoundingClientRect();
  const openerBox = boxOf(opener);
  const above = openerBox.top - windowBox.top - element.offsetHeight - OPENER_GAP;
  const below = openerBox.bottom - windowBox.top + OPENER_GAP;

  const furthestLeft = windowBox.width - element.offsetWidth - WINDOW_MARGIN;
  const furthestTop = windowBox.height - element.offsetHeight - WINDOW_MARGIN;
  const left = clamp(openerBox.left - windowBox.left, WINDOW_MARGIN, furthestLeft);
  const top = clamp(opensUpwards ? above : below, WINDOW_MARGIN, furthestTop);

  element.style.left = `${left}px`;
  element.style.top = `${top}px`;
}

function createMenuItem(item) {
  const { label, description, icon, isSelected, isDangerous, isDisabled, run } = item;

  const button = createElement(
    'button',
    isDangerous ? 'danger' : '',
    html`
      ${icon}
      <span>${escapeHtml(label)}${description && `<small>${escapeHtml(description)}</small>`}</span>
      ${isSelected && icons.check}
    `,
  );

  button.setAttribute('role', 'menuitem');
  button.disabled = !!isDisabled;
  button.onclick = () => {
    closeMenu();
    run?.();
  };

  return button;
}

function createMenuEntry(entry) {
  if (entry === SEPARATOR) return createElement('hr');
  if (typeof entry === 'string') return createElement('p', '', entry);

  return createMenuItem(entry);
}

export function showMenu(opener, entries, { opensUpwards = false } = {}) {
  if (justClosedOpener === opener) return;
  closeMenu();

  const element = createElement('div', 'bmenu');
  element.setAttribute('role', 'menu');
  element.append(...entries.map(createMenuEntry));

  open(menu, element, opener, opensUpwards);
}

export function showChoices(opener, choices, selectedIndex, onSelect) {
  showMenu(
    opener,
    choices.map(({ label, description }, index) => ({
      label,
      description,
      isSelected: index === selectedIndex,
      run: () => onSelect(index),
    })),
  );
}

export function showCard(opener, markup, className) {
  if (justClosedOpener === opener) return null;
  closeCard();
  closeMenu();

  const element = createElement('div', `bcard ${className}`, markup);
  open(card, element, opener);

  queryAll('[data-shut]', element).forEach((button) => {
    button.onclick = closeCard;
  });

  return element;
}

export function showDialog(label, className, markup) {
  closeOverlays();

  const backdrop = createElement(
    'div',
    'bsheet',
    html`
      <div class="panel ${className}" role="dialog" aria-label="${label}">${markup}</div>
    `,
  );

  backdrop.onclick = (event) => {
    if (event.target === backdrop) closeOverlays();
  };

  queryAll('[data-shut]', backdrop).forEach((button) => {
    button.onclick = closeOverlays;
  });

  boWindow.append(backdrop);

  return backdrop.firstChild;
}

function closeOnOutsideClick(event) {
  const isOutside = (overlay) => overlay.element && !overlay.element.contains(event.target);

  justClosedOpener = null;

  if (isOutside(menu)) {
    justClosedOpener = menu.opener;
    closeMenu();
  }

  if (isOutside(card) && !event.target.closest('.bmenu')) {
    justClosedOpener ??= card.opener;
    closeCard();
  }
}

boWindow.addEventListener('pointerdown', closeOnOutsideClick, true);
leavingTool.subscribe(closeOverlays);

onEscape(() => {
  if (!isMenuOpen()) return false;

  closeMenu();
  return true;
});

onEscape(() => {
  if (!card.element && !query('.bsheet', boWindow)) return false;

  closeOverlays();
  return true;
});
