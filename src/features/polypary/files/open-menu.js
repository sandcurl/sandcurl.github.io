import { createElement, html, query, queryAll } from '../../../shared/dom.js';
import { onEscape } from '../../../shared/escape-key.js';
import { icons } from '../../../shared/icons.js';
import { baseName } from '../../../shared/paths.js';
import { polyparyWindow } from '../window/window.js';
import { graphFiles, openGraphFile } from './files.js';

let menu = null;

function closeMenu() {
  menu?.remove();
  menu = null;
}

const renderFile = (path) => html`
  <button data-pf="${path}">${icons.typescript}${baseName(path)}</button>
`;

function openMenu() {
  menu = createElement(
    'div',
    'bmenu pmenu',
    html`
      <p>sandcurl</p>
      ${graphFiles.all.map(renderFile)}
    `,
  );

  queryAll('button', menu).forEach((button) => {
    button.onclick = () => {
      closeMenu();
      openGraphFile(button.dataset.pf);
    };
  });

  query('.pmain', polyparyWindow).append(menu);
}

query('.popen', polyparyWindow).onclick = () => {
  if (menu) closeMenu();
  else openMenu();
};

polyparyWindow.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.pmenu,.popen')) closeMenu();
});

onEscape(() => {
  if (!menu) return false;

  closeMenu();
  return true;
});
