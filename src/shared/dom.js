export const query = (selector, root = document) => root.querySelector(selector);

export const queryAll = (selector, root = document) => [...root.querySelectorAll(selector)];

export function createElement(tag, className, innerHtml) {
  const element = document.createElement(tag);

  if (className) element.className = className;
  if (innerHtml !== undefined) element.innerHTML = innerHtml;

  return element;
}

const HTML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };

export const escapeHtml = (text) =>
  text.replace(/[&<>"]/g, (character) => HTML_ENTITIES[character]);

const removeIndentation = (markup) =>
  markup
    .replace(/^\s*\n\s*|\s*\n\s*$/g, '')
    .replace(/>\s*\n\s*/g, '>')
    .replace(/\s*\n\s*(<|\/?>)/g, '$1')
    .replace(/\s*\n\s*/g, ' ');

const toMarkup = (value) => {
  if (Array.isArray(value)) return value.map(toMarkup).join('');
  if (value === false || value === null || value === undefined) return '';

  return String(value);
};

export const html = (strings, ...values) =>
  strings.reduce(
    (markup, part, index) =>
      markup + removeIndentation(part) + (index < values.length ? toMarkup(values[index]) : ''),
    '',
  );
