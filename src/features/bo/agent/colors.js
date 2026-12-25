import { isColor } from '../../../shared/page/page-rules.js';

const DARK_TEXT = '#111111';
const LIGHT_TEXT = '#ffffff';
const LIGHT_BACKGROUND_LUMINANCE = 0.18;
const HEX_COLOR = /#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/;

const NOT_COLOR_NAMES = [
  'inherit',
  'initial',
  'unset',
  'revert',
  'transparent',
  'canvas',
  'field',
  'mark',
  'menu',
  'window',
  'highlight',
  'text',
  'font',
];

const isColorName = (word) => word.length > 2 && !NOT_COLOR_NAMES.includes(word) && isColor(word);

export const findColor = (message) =>
  message.match(HEX_COLOR)?.[0] ?? message.split(/[^a-z]+/).find(isColorName);

function toRgb(color) {
  const context = document.createElement('canvas').getContext('2d');

  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);

  return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3);
}

function luminanceOf(color) {
  const [red, green, blue] = toRgb(color).map((channel) => (channel / 255) ** 2.2);

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

export const readableTextColor = (background) =>
  luminanceOf(background) > LIGHT_BACKGROUND_LUMINANCE ? DARK_TEXT : LIGHT_TEXT;
