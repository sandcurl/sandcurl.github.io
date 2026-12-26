import { TOOL_IDS } from './page.js';

const PROPERTY = /^\s*(\w+)\s*:\s*(.*?)\s*,?\s*$/;
const QUOTED = /"(?:[^"\\]|\\.)*"/g;
const COLOR_WITH_ALPHA = /^#(.{4}|.{8})$/;
const MIN_TITLE_SIZE = 14;
const MAX_TITLE_SIZE = 96;

export const isColor = (value) =>
  typeof value === 'string' && !COLOR_WITH_ALPHA.test(value) && CSS.supports('color', value);

const isTitle = (value) => typeof value === 'string' && value.trim() !== '';

const isTitleSize = (value) =>
  typeof value === 'number' && value >= MIN_TITLE_SIZE && value <= MAX_TITLE_SIZE;

const isToolOrder = (value) =>
  Array.isArray(value) &&
  value.length > 0 &&
  value.every((id) => TOOL_IDS.includes(id)) &&
  new Set(value).size === value.length;

function findWrongTool(text) {
  const seen = new Set();

  for (const { 0: quoted, index } of text.matchAll(QUOTED)) {
    const id = quoted.slice(1, -1);
    if (!TOOL_IDS.includes(id) || seen.has(id)) return { offset: index, length: quoted.length };

    seen.add(id);
  }

  return null;
}

const PAGE_RULES = {
  title: {
    isValid: isTitle,
    problem: 'title needs some text in quotes.',
    type: 'string',
    description: 'The headline.',
  },
  size: {
    isValid: isTitleSize,
    problem: 'size is a number from 14 to 96.',
    type: 'number',
    description: 'Headline size in pixels, 14 to 96.',
  },
  background: {
    isValid: isColor,
    problem: 'background needs a color in quotes.',
    type: 'string',
    description: 'Any CSS color.',
  },
  text: {
    isValid: isColor,
    problem: 'text needs a color in quotes.',
    type: 'string',
    description: 'Any CSS color.',
  },
  order: {
    isValid: isToolOrder,
    problem: 'order lists "tie", "polypary", "bo" and "goblin", once each.',
    findWrongPart: findWrongTool,
    type: 'Tool[]',
    description: 'The tools, top to bottom. Leave one out to hide it.',
  },
};

export function parsePropertyLine(line) {
  const [, name, text] = line.match(PROPERTY) ?? [];
  if (!Object.hasOwn(PAGE_RULES, name)) return null;

  return { name, text, rule: PAGE_RULES[name] };
}

export function describeProblem(line, { text, rule }) {
  const valueStart = line.indexOf(text, line.indexOf(':') + 1);
  const { offset, length } = rule.findWrongPart?.(text) ?? { offset: 0, length: text.length };
  const start = valueStart + offset;

  return { message: rule.problem, start, end: start + Math.max(1, length) };
}
