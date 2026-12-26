import { highlight } from '../../../shared/code-editor/highlight.js';
import { createElement, escapeHtml, html, query } from '../../../shared/dom.js';
import { isTouchDevice } from '../../../shared/environment.js';
import { leavingTool } from '../../../shared/navigation.js';
import { clamp } from '../../../shared/numbers.js';
import { problemsIn } from '../../../shared/page/page-problems.js';
import { parsePropertyLine } from '../../../shared/page/page-rules.js';
import { workspace } from '../../../shared/workspace/workspace.js';
import { popup } from '../popup/popup.js';
import { editor, tieWindow } from '../window/window.js';
import { describeSymbol } from './symbols.js';

const HOVER_DELAY = 400;
const LINE_HEIGHT = 22;
const DEFAULT_CHARACTER_WIDTH = 8.4;
const GAP_BELOW_LINE = 3;
const GAP_ABOVE_LINE = 28;
const STATUS_BAR_SPACE = 50;

let tooltip = null;
let hoverTimer = 0;

function hideDocs() {
  clearTimeout(hoverTimer);
  tooltip?.remove();
  tooltip = null;
}

function characterAt(event) {
  const firstLine = query('.ln .t', editor.element);
  if (!firstLine) return null;

  const box = firstLine.getBoundingClientRect();
  const block = query('.block', editor.element);
  const characterWidth = block?.getBoundingClientRect().width || DEFAULT_CHARACTER_WIDTH;

  const lineIndex = Math.floor((event.clientY - box.y) / LINE_HEIGHT);
  const column = Math.floor((event.clientX - box.x) / characterWidth);
  const lines = editor.textarea.value.split('\n');
  const line = lines[lineIndex];

  if (!line || column < 0 || column >= line.length) return null;

  return { lines, line, lineIndex, column, firstLineTop: box.y };
}

function renderSymbol({ signature, importedName, description }) {
  return html`
    <p>${highlight(signature)}</p>
    ${importedName && `<p>${highlight(`import ${importedName}`)}</p>`}
    ${description && `<p class="doc-desc">${description}</p>`}
  `;
}

function renderDocs({ lines, line, lineIndex, column }) {
  const problem = problemsIn(editor.file).get(lineIndex);

  if (problem && column >= problem.start && column < problem.end) {
    return `<p class="err">${escapeHtml(problem.message)}</p>`;
  }

  const property = editor.file === workspace.pagePath && parsePropertyLine(line);

  if (property) {
    const { type, description } = property.rule;
    return renderSymbol({ signature: `(property) ${property.name}: ${type}`, description });
  }

  const symbol = describeSymbol(editor.file, lines, { lineIndex, column });
  return symbol ? renderSymbol(symbol) : '';
}

function placeTooltip(event, { lineIndex, firstLineTop }) {
  const windowBox = tieWindow.getBoundingClientRect();
  const lineBottom = firstLineTop - windowBox.y + (lineIndex + 1) * LINE_HEIGHT;
  const below = lineBottom + GAP_BELOW_LINE;
  const above = below - tooltip.offsetHeight - GAP_ABOVE_LINE;
  const fitsBelow = below + tooltip.offsetHeight <= windowBox.height - STATUS_BAR_SPACE;

  const left = event.clientX - windowBox.x - 10;
  const furthestLeft = windowBox.width - tooltip.offsetWidth - 14;

  tooltip.style.left = `${clamp(left, 12, furthestLeft)}px`;
  tooltip.style.top = `${fitsBelow ? below : above}px`;
}

function showDocs(event) {
  const character = characterAt(event);
  const docs = character && renderDocs(character);
  if (!docs) return;

  tooltip = createElement('div', 'pop doc', docs);
  tieWindow.append(tooltip);
  placeTooltip(event, character);
}

function showDocsAfterDelay(event) {
  hideDocs();
  if (event.buttons || popup.element || !editor.file.endsWith('.ts')) return;

  hoverTimer = setTimeout(() => showDocs(event), HOVER_DELAY);
}

if (!isTouchDevice) {
  editor.element.addEventListener('scroll', hideDocs);
  editor.textarea.addEventListener('pointerleave', hideDocs);
  editor.textarea.addEventListener('pointermove', showDocsAfterDelay);
}

tieWindow.addEventListener('pointerdown', hideDocs);
leavingTool.subscribe(hideDocs);
