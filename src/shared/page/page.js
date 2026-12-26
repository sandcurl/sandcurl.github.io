import { createSignal } from '../signal.js';

export const TOOL_NAMES = {
  tie: 'tie',
  polypary: 'Polypary',
  bo: 'Bo',
  goblin: 'Goblin',
};

export const TOOL_IDS = Object.keys(TOOL_NAMES);

export const INITIAL_PAGE = {
  title: 'A small developer tools studio',
  size: 22,
  background: '#ffffff',
  text: '#111111',
  order: TOOL_IDS,
};

const LONG_TITLE_LENGTH = 60;

export const page = structuredClone(INITIAL_PAGE);

export const pageChanged = createSignal();

export const hasLongTitle = () => page.title.length > LONG_TITLE_LENGTH;

export const isSameValue = (first, second) => JSON.stringify(first) === JSON.stringify(second);

export const isInitialPage = () => isSameValue(page, INITIAL_PAGE);

export const restoreInitialPage = () => Object.assign(page, structuredClone(INITIAL_PAGE));
