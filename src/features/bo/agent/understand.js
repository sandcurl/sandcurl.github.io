import { INITIAL_PAGE, page, TOOL_NAMES } from '../../../shared/page/page.js';
import { findColor, readableTextColor } from './colors.js';

const MIN_TITLE_SIZE = 14;
const MAX_TITLE_SIZE = 96;

const RESET = /\b(reset|put it back|start over|restore)\b/;
const QUOTED_TITLE = /(?:headline|title|say|call it)\s*(?:to say|to|say|:)?\s*[“"'](.+?)[”"']?$/i;
const SPOKEN_TITLE = /^say\s+(.+)$/i;
const HIDE_TOOL = /\b(hide|remove)\b.*\b(tie|polypary|bo|goblin)\b/;
const SHOW_TOOL = /\bshow\b.*\b(tie|polypary|bo|goblin)\b/;
const MOVE_TOOL = /(tie|polypary|bo|goblin|yourself)\b.*\b(first|top|last|bottom)/;
const BIGGER = /\b(bigger|larger|huge|louder)\b/;
const SMALLER = /\b(smaller|quieter|tiny)\b/;
const TEXT_COLOR = /\b(text|font|foreground)\b/;

const withoutTool = (id) => page.order.filter((tool) => tool !== id);

function resetPage(message) {
  if (!RESET.test(message)) return null;

  return { reply: 'Put the page back the way it started.', changes: { ...INITIAL_PAGE } };
}

function changeTitle(message, originalMessage) {
  const match = originalMessage.match(QUOTED_TITLE) ?? originalMessage.match(SPOKEN_TITLE);
  if (!match) return null;

  return { reply: 'I changed the headline.', changes: { title: match[1].trim() } };
}

function hideTool(message) {
  const [, , id] = message.match(HIDE_TOOL) ?? [];
  const order = withoutTool(id);
  if (!id || !order.length) return null;

  return { reply: `Hid ${TOOL_NAMES[id]}.`, changes: { order } };
}

function showTool(message) {
  const [, id] = message.match(SHOW_TOOL) ?? [];
  if (!id || page.order.includes(id)) return null;

  return { reply: `Added ${TOOL_NAMES[id]} back.`, changes: { order: [...page.order, id] } };
}

function moveTool(message) {
  const [, name, position] = message.match(MOVE_TOOL) ?? [];
  if (!name) return null;

  const id = name === 'yourself' ? 'bo' : name;
  const isLast = position === 'last' || position === 'bottom';
  const others = withoutTool(id);

  const reply =
    id === 'bo' && !isLast
      ? 'I moved myself to the top.'
      : `${TOOL_NAMES[id]} is now ${isLast ? 'last' : 'first'}.`;

  return { reply, changes: { order: isLast ? [...others, id] : [id, ...others] } };
}

function resizeTitle(message) {
  if (BIGGER.test(message)) {
    const size = Math.min(MAX_TITLE_SIZE, Math.round(page.size * 1.4));
    return { reply: 'The headline is bigger.', changes: { size } };
  }

  if (SMALLER.test(message)) {
    const size = Math.max(MIN_TITLE_SIZE, Math.round(page.size * 0.75));
    return { reply: 'The headline is smaller.', changes: { size } };
  }

  return null;
}

function changeTheme(message) {
  if (/\bdark\b/.test(message)) {
    return {
      reply: 'The page is dark now.',
      changes: { background: '#141414', text: '#ececec' },
    };
  }

  if (/\blight\b/.test(message)) {
    return {
      reply: 'The page is light again.',
      changes: { background: '#ffffff', text: '#111111' },
    };
  }

  return null;
}

function changeColor(message) {
  const color = findColor(message);
  if (!color) return null;

  if (TEXT_COLOR.test(message)) {
    return { reply: `The text is ${color}.`, changes: { text: color } };
  }

  return {
    reply: `The background is ${color}, with text you can read on it.`,
    changes: { background: color, text: readableTextColor(color) },
  };
}

const REQUESTS = [
  resetPage,
  changeTitle,
  hideTool,
  showTool,
  moveTool,
  resizeTitle,
  changeTheme,
  changeColor,
];

export function understand(originalMessage) {
  const message = originalMessage.toLowerCase().trim();

  for (const request of REQUESTS) {
    const answer = request(message, originalMessage);
    if (answer) return answer;
  }

  return null;
}
