import { createCodeEditor } from '../../../shared/code-editor/code-editor.js';
import { html, query } from '../../../shared/dom.js';
import { icons, windowControls } from '../../../shared/icons.js';

const LAYOUT_BUTTONS = [
  { layout: 'code', icon: icons.code, label: 'Code layout ⌘1' },
  { layout: 'both', icon: icons.splitView, label: 'Split layout ⌘2' },
  { layout: 'talk', icon: icons.chat, label: 'Chat layout ⌘3' },
];

const renderLayoutButton = ({ layout, icon, label }) => html`
  <button data-l="${layout}" aria-label="${label}" title="${label}">${icon}</button>
`;

const projectBar = html`
  <div class="pill mid">
    <button class="bproject" aria-label="Project">
      ${icons.folder}<b>sandcurl</b>${icons.chevronDown}
    </button>
    <i>/</i>
    <button class="bbranch" aria-label="Worktree">
      ${icons.branch}<b></b>${icons.chevronDown}
    </button>
    <button class="count"></button>
    <s></s>
    <button class="bfind" aria-label="Search" title="Search">${icons.search}</button>
  </div>
`;

const toolButtons = html`
  <div class="pill">
    <button class="bterm-btn" aria-label="Terminal" title="Terminal">${icons.terminal}</button>
    <button class="bcube-btn" aria-label="Agents and skills" title="Agents and skills">
      ${icons.cube}
    </button>
    <button class="bgear-btn" aria-label="Settings" title="Settings">${icons.settings}</button>
  </div>
`;

const titleBar = html`
  <div class="bbar">
    <div>
      ${windowControls}
      <div class="pill layouts">${LAYOUT_BUTTONS.map(renderLayoutButton)}</div>
    </div>
    ${projectBar}
    <div>${toolButtons}</div>
  </div>
`;

const filesPane = html`
  <section class="files">
    <div class="fbar">
      <label class="find">
        ${icons.search}
        <input
          type="search"
          aria-label="Find a file"
          placeholder="Find a file"
          autocomplete="off"
          spellcheck="false"
        >
      </label>
      <button class="fhide" aria-label="Hide project tree" title="Hide project tree">
        ${icons.sidebar}
      </button>
      <button class="ffold"></button>
    </div>
    <div class="tree"></div>
  </section>
`;

const editorPane = html`
  <section class="edit">
    <div class="btabs"></div>
    <p class="bcrumb"></p>
    <div class="review" hidden></div>
    <p class="none bempty" hidden>No file open</p>
  </section>
`;

const composerForm = html`
  <form>
    <div class="queue" hidden></div>
    <button type="button" class="bcmd" aria-label="Add to message" title="Add to message">
      ${icons.plus}
    </button>
    <input
      aria-label="Message Bo"
      autocomplete="off"
      maxlength="200"
      placeholder="Type / for commands"
    >
    <button type="submit" class="bsend" aria-label="Send" disabled>${icons.enter}</button>
  </form>
`;

const chatPane = html`
  <section class="chat">
    <div class="btabs"></div>
    ${composerForm}
  </section>
`;

export const boWindow = query('#w-bo');

boWindow.innerHTML = html`
  ${titleBar}
  <div class="bo">
    ${filesPane}
    ${editorPane}
    ${chatPane}
  </div>
`;

const editorSection = query('.edit', boWindow);

export const editor = createCodeEditor(editorSection);
export const reviewPane = query('.review', boWindow);
export const messageForm = query('form', boWindow);
export const messageInput = query('form input', boWindow);

editorSection.insertBefore(editor.element, reviewPane);
