import { query, queryAll } from '../../../shared/dom.js';
import { navigation } from '../../../shared/navigation.js';
import { refreshWindows } from '../../../shared/refresh.js';
import { boWindow } from '../window/window.js';

const LAYOUT_BY_KEY = {
  1: 'code',
  2: 'both',
  3: 'talk',
};

export const layout = {
  name: 'both',
  showsFiles: false,
};

const panes = query('.bo', boWindow);
const buttons = queryAll('.layouts button', boWindow);

const showsFilesByDefault = (name) => (name === 'both' ? layout.showsFiles : name === 'code');

export function setLayout(name, showsFiles = showsFilesByDefault(name)) {
  layout.name = name;
  layout.showsFiles = showsFiles;

  panes.className = `bo ${name}${showsFiles ? '' : ' nofiles'}`;
  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.l === name));
  });
}

export function toggleFiles(isVisible) {
  setLayout(layout.name, isVisible);
  refreshWindows();
}

buttons.forEach((button) => {
  button.onclick = () => {
    setLayout(button.dataset.l);
    refreshWindows();
  };
});

query('.fhide', boWindow).onclick = () => toggleFiles(false);

addEventListener('keydown', (event) => {
  const name = LAYOUT_BY_KEY[event.key];
  const isShortcut = (event.metaKey || event.ctrlKey) && name;
  if (navigation.tool !== 'bo' || !isShortcut) return;

  event.preventDefault();
  setLayout(name);
});

setLayout(layout.name);
