import { queryAll } from '../../../shared/dom.js';
import { runCommand } from '../commands/commands.js';
import { explorerOptions } from '../explorer/explorer-options.js';
import { closePopup, popup, showMenu } from '../popup/popup.js';
import { positionInWindow, tieWindow } from '../window/window.js';
import { MENUS, SEPARATOR } from './menus.js';

const buttons = queryAll('.menus button', tieWindow);
const menuButtons = buttons.slice(0, -1);
const paletteButton = buttons.at(-1);

function labelOf({ label, option }) {
  if (!option) return label;

  return `${explorerOptions[option] ? '[x]' : '[ ]'} ${label}`;
}

function openMenu(button) {
  const { left, bottom } = positionInWindow(button);

  const items = MENUS[button.textContent].map(
    (item) =>
      item !== SEPARATOR && {
        label: labelOf(item),
        shortcut: item.shortcut,
        run: () => runCommand(item.command, { focusEditor: true }),
      },
  );

  showMenu(items, { left: left - 8, top: bottom + 1, opener: button });
}

buttons.forEach((button) => {
  button.onpointerdown = (event) => event.preventDefault();
});

menuButtons.forEach((button) => {
  button.onclick = () => {
    if (popup.opener === button) closePopup();
    else openMenu(button);
  };

  button.onpointerenter = () => {
    if (popup.opener && popup.opener !== button) openMenu(button);
  };
});

paletteButton.onclick = () => runCommand('goToFile');
