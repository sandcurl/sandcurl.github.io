import { createCodeEditor } from '../../../shared/code-editor/code-editor.js';
import { html, query } from '../../../shared/dom.js';
import { icons, windowControls } from '../../../shared/icons.js';
import { closeTool } from '../../../shared/navigation.js';
import { MENU_NAMES } from '../menu-bar/menus.js';

const titleBar = html`
  <div class="tbar">
    ${windowControls}
    <b>${icons.prompt}tie</b>
    <div class="dim">
      <button class="tmax-btn" aria-label="Expand" title="Expand">${icons.expand}</button>
      <button class="tshut-btn" aria-label="Close" title="Close">${icons.close}</button>
    </div>
  </div>
`;

const menuBar = html`
  <div class="menus">
    ${MENU_NAMES.map(
      (name) => `<button aria-expanded="false" aria-haspopup="menu">${name}</button>`,
    )}
    <button aria-label="Command Palette" title="Command Palette">${icons.command}</button>
  </div>
`;

const sidebar = html`
  <div class="side">
    ${menuBar}
    <p class="root">${icons.openFolder}sandcurl</p>
    <div class="tree"></div>
  </div>
`;

const previewSwitch = html`
  <div class="tview" hidden>
    <button aria-label="Show source" title="Show source">${icons.code}</button>
    <button aria-label="Show preview" title="Show preview">${icons.eye}</button>
  </div>
`;

const findBar = html`
  <div class="tfind" hidden>
    ${icons.search}
    <input aria-label="Find in file" placeholder="Find" autocomplete="off" spellcheck="false">
    <span></span>
    <button class="fnext" aria-label="Next match">↓</button>
    <button class="fclose" aria-label="Close find">${icons.close}</button>
  </div>
`;

const main = html`
  <div class="main">
    <div class="thead">
      <div class="ttabs"></div>
      ${previewSwitch}
    </div>
    <p class="crumb"></p>
    ${findBar}
    <div class="mdview" hidden></div>
  </div>
`;

const statusBar = html`
  <div class="tfoot">
    <div>
      <button class="where" title="Copy relative path"></button>
      <button class="problems" title="Go to next error"></button>
    </div>
    <div>
      <button class="git" title="Copy branch name"></button>
      <span class="repo-state"></span>
    </div>
  </div>
`;

export const tieWindow = query('#w-tie');

tieWindow.innerHTML = html`
  ${titleBar}
  <div class="tie">
    ${sidebar}
    ${main}
    ${statusBar}
  </div>
`;

const mainPane = query('.main', tieWindow);

export const editor = createCodeEditor(mainPane, { hasBlockCursor: true });

mainPane.insertBefore(editor.element, query('.mdview', tieWindow));

query('.tmax-btn', tieWindow).onclick = () => tieWindow.classList.toggle('wide');
query('.tshut-btn', tieWindow).onclick = closeTool;

export function positionInWindow(element) {
  const windowBox = tieWindow.getBoundingClientRect();
  const box = element.getBoundingClientRect();

  return {
    left: box.left - windowBox.left,
    top: box.top - windowBox.top,
    bottom: box.bottom - windowBox.top,
    width: box.width,
  };
}
