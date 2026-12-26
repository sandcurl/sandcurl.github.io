import { html, query, queryAll } from '../../../shared/dom.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import {
  AGENTS,
  defaultOptions,
  MODELS,
  PERMISSIONS,
  REASONING_LEVELS,
} from '../agent/agent-options.js';
import { closeButton, showChoices, showDialog } from '../overlays/overlays.js';
import { boWindow, editor } from '../window/window.js';
import { renderSegments } from './segments.js';

const FONT_SIZES = [12, 13, 14, 15];

const appearance = {
  fontSize: 13,
  showsLineNumbers: true,
};

function addControl(row, markup) {
  row.insertAdjacentHTML('beforeend', markup);

  return row.lastElementChild;
}

function connectFontSize(row) {
  const labels = FONT_SIZES.map((size) => `${size}px`);
  const control = addControl(row, renderSegments(labels, FONT_SIZES.indexOf(appearance.fontSize)));

  queryAll('button', control).forEach((button, index) => {
    button.onclick = () => {
      appearance.fontSize = FONT_SIZES[index];
      boWindow.style.setProperty('--code', labels[index]);
      openSettings('Appearance');
    };
  });
}

function connectLineNumbers(row) {
  const control = addControl(
    row,
    html`
      <button
        class="toggle"
        role="switch"
        aria-checked="${String(appearance.showsLineNumbers)}"
        aria-label="Show line numbers"
      ></button>
    `,
  );

  control.onclick = () => {
    appearance.showsLineNumbers = !appearance.showsLineNumbers;
    editor.element.classList.toggle('nonum', !appearance.showsLineNumbers);
    openSettings('Appearance');
  };
}

const connectDefaultOption = (option, choices, section) => (row) => {
  const control = addControl(
    row,
    html`
      <button class="bsel">
        <span>${choices[defaultOptions[option]].label}</span>
        ${icons.chevronDown}
      </button>
    `,
  );

  control.onclick = () =>
    showChoices(control, choices, defaultOptions[option], (index) => {
      defaultOptions[option] = index;
      openSettings(section);
    });
};

const SECTIONS = {
  Appearance: {
    description: 'How the app looks on this computer',
    rows: [
      {
        label: 'Code font size',
        description: 'Editor and diffs',
        connect: connectFontSize,
      },
      {
        label: 'Show line numbers',
        description: 'In the editor',
        connect: connectLineNumbers,
      },
    ],
  },
  Models: {
    description: 'New sessions start with this',
    rows: [
      {
        label: 'Default model',
        connect: connectDefaultOption('model', MODELS, 'Models'),
      },
      {
        label: 'Default reasoning',
        connect: connectDefaultOption('reasoning', REASONING_LEVELS, 'Models'),
      },
    ],
  },
  'Agents and permissions': {
    description: 'New sessions start with this',
    rows: [
      {
        label: 'Default agent',
        connect: connectDefaultOption('agent', AGENTS, 'Agents and permissions'),
      },
      {
        label: 'Permissions',
        connect: connectDefaultOption('permissions', PERMISSIONS, 'Agents and permissions'),
      },
    ],
  },
};

const renderRow = ({ label, description }) => html`
  <div class="srow">
    <span>${label}${description && `<small>${description}</small>`}</span>
  </div>
`;

const renderSectionButton = (name, currentSection) => html`
  <button class="${name === currentSection && 'sel'}" data-p="${name}"><span>${name}</span></button>
`;

function openSettings(sectionName = 'Appearance') {
  const { description, rows } = SECTIONS[sectionName];

  const dialog = showDialog(
    'Settings',
    'bkit bset',
    html`
      <aside>
        <header><b>Settings</b></header>
        <div class="klist">
          ${Object.keys(SECTIONS).map((name) => renderSectionButton(name, sectionName))}
        </div>
      </aside>
      <div class="kform">
        <header><b>${sectionName}</b><i></i>${closeButton}</header>
        <div>
          <small>${description}</small>
          ${rows.map(renderRow)}
        </div>
      </div>
    `,
  );

  queryAll('.srow', dialog).forEach((row, index) => rows[index].connect(row));

  queryAll('[data-p]', dialog).forEach((button) => {
    button.onclick = () => openSettings(button.dataset.p);
  });
}

query('.bgear-btn', boWindow).onclick = () => openSettings();
