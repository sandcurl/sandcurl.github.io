import { highlight } from '../../../shared/code-editor/highlight.js';
import { createElement, html, query, queryAll } from '../../../shared/dom.js';
import { refreshWindows } from '../../../shared/refresh.js';
import { GRAPH_SOURCE } from '../../../shared/workspace/sample-files.js';
import { registerDialogCommands } from '../commands/commands.js';
import { explorerOptions } from '../explorer/explorer-options.js';
import { allMenuItems } from '../menu-bar/menus.js';
import { closePopup, openPopup } from '../popup/popup.js';
import { tieWindow } from '../window/window.js';
import { applyTheme, THEMES } from './themes.js';

const EXPLORER_WIDTHS = {
  Narrow: 200,
  Default: 236,
  Wide: 300,
};

const PREVIEW_START = 11;
const PREVIEW_END = 18;

const settings = {
  section: 'Appearance',
  theme: 'auto',
  explorerWidth: 'Default',
};

function createOption({ name, description, value, choices, onChange }) {
  const option = createElement(
    'div',
    'topt',
    html`
      <div>
        <b>${name}</b>
        <p>${description}</p>
      </div>
      <button>${value} ▾</button>
    `,
  );

  const createChoice = (choice) => {
    const button = createElement('button', choice === value ? 'sel' : '', choice);

    button.onclick = () => {
      onChange(choice);
      refreshWindows();
      openSettings(settings.section);
    };

    return button;
  };

  query('button', option).onclick = () => {
    const openList = query('.tlist', option.parentNode);
    const wasOpenHere = openList?.parentNode === option;

    openList?.remove();
    if (wasOpenHere) return;

    const list = createElement('div', 'tlist');
    list.append(...choices.map(createChoice));
    option.append(list);
  };

  return option;
}

const createSwitch = (name, description, option) =>
  createOption({
    name,
    description,
    value: explorerOptions[option] ? 'on' : 'off',
    choices: ['on', 'off'],
    onChange(choice) {
      explorerOptions[option] = choice === 'on';
    },
  });

function createThemePreview() {
  const lines = GRAPH_SOURCE.split('\n').slice(PREVIEW_START, PREVIEW_END);

  return createElement(
    'pre',
    '',
    lines.map((line, index) => `<div><i>${index + 1}</i>${highlight(line)}</div>`).join(''),
  );
}

const createAppearanceSection = () => [
  createOption({
    name: 'Syntax theme',
    description: "Color scheme used to highlight code; auto uses the editor's own scheme.",
    value: settings.theme,
    choices: Object.keys(THEMES),
    onChange(theme) {
      settings.theme = theme;
      applyTheme(tieWindow, theme);
    },
  }),
  createElement('p', 'tt', 'Preview'),
  createThemePreview(),
];

const createFilesSection = () => [
  createSwitch(
    'Show hidden files',
    'List files and folders whose names start with a dot in the explorer.',
    'hidden',
  ),
  createSwitch(
    'Show ignored files',
    'List files and folders matched by .gitignore in the explorer.',
    'ignored',
  ),
];

const createLayoutSection = () => [
  createOption({
    name: 'Explorer width',
    description: 'Width of the file explorer.',
    value: settings.explorerWidth,
    choices: Object.keys(EXPLORER_WIDTHS),
    onChange(width) {
      settings.explorerWidth = width;
      query('.tie', tieWindow).style.setProperty('--side', `${EXPLORER_WIDTHS[width]}px`);
    },
  }),
];

const createKeybindingsSection = () =>
  allMenuItems()
    .filter((item) => item.shortcut)
    .sort((first, second) => first.label.localeCompare(second.label))
    .map(({ label, shortcut }) =>
      createElement('p', 'tkey', `<span>${label}</span><kbd>${shortcut}</kbd>`),
    );

const SECTIONS = {
  Appearance: createAppearanceSection,
  Files: createFilesSection,
  Layout: createLayoutSection,
  Keybindings: createKeybindingsSection,
};

const renderSectionButton = (name, currentSection) => html`
  <button class="${name === currentSection && 'sel'}" data-s="${name}">${name}</button>
`;

function openSettings(section = 'Appearance') {
  settings.section = section;

  const dialog = openPopup(
    'pop tset',
    html`
      <nav>
        <button class="back">← Settings</button>
        ${Object.keys(SECTIONS).map((name) => renderSectionButton(name, section))}
      </nav>
      <div class="tpane">
        <p class="tt">${section}</p>
      </div>
    `,
  );

  query('.tpane', dialog).append(...SECTIONS[section]());
  query('.back', dialog).onclick = closePopup;

  queryAll('[data-s]', dialog).forEach((button) => {
    button.onclick = () => openSettings(button.dataset.s);
  });

  tieWindow.append(dialog);
}

registerDialogCommands({ settings: () => openSettings() });
