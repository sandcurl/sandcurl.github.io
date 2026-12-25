import { query } from '../../shared/dom.js';
import { TOOL_IDS } from '../../shared/page/page.js';

export const headline = query('h1');
export const toolList = query('.rows');
export const resetButton = query('#back');

export const toolRows = Object.fromEntries(
  TOOL_IDS.map((id) => [id, query(`li[data-id="${id}"]`, toolList)]),
);

export const toolLinks = Object.fromEntries(TOOL_IDS.map((id) => [id, query('a', toolRows[id])]));
