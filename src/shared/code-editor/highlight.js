import { escapeHtml } from '../dom.js';

const TOKENS = [
  { className: 'c', pattern: /\/\/.*|^#.*/ },
  { className: 's', pattern: /"(?:[^"\\]|\\.)*"?|`[^`]*`/ },
  { className: 'k', pattern: /\b(?:export|const|import|type|from|function|for|of|if|return)\b/ },
  { className: 'y', pattern: /\b(?:string|number|Page)\b/ },
  { className: 'n', pattern: /\b\d+(?:\.\d+)?\b/ },
  { className: 'f', pattern: /\b[a-z]\w*(?=\()/ },
  { className: 'o', pattern: /[=><*+]+/ },
];

const TOKEN_PATTERN = new RegExp(TOKENS.map(({ pattern }) => `(${pattern.source})`).join('|'), 'g');

const isTypeFunctionCall = (line, match) =>
  match[0] === 'type' && /type\(/.test(line.slice(match.index));

export function highlight(line) {
  let markup = '';
  let position = 0;

  for (const match of line.matchAll(TOKEN_PATTERN)) {
    if (isTypeFunctionCall(line, match)) continue;

    const { className } = TOKENS[match.slice(1).findIndex(Boolean)];
    const textBefore = escapeHtml(line.slice(position, match.index));

    markup += `${textBefore}<span class="${className}">${escapeHtml(match[0])}</span>`;
    position = match.index + match[0].length;
  }

  return markup + escapeHtml(line.slice(position));
}
