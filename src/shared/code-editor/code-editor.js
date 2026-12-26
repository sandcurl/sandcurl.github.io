import { createElement, escapeHtml, html, query, queryAll } from '../dom.js';
import { isTouchDevice } from '../environment.js';
import { problemBadge } from '../icons.js';
import { clamp } from '../numbers.js';
import { problemsIn } from '../page/page-problems.js';
import { refreshWindows } from '../refresh.js';
import { createSignal } from '../signal.js';
import { diffFile, diffText } from '../workspace/diff.js';
import { fileExists, workspace } from '../workspace/workspace.js';
import { highlight } from './highlight.js';

const EMPTY_LINES_BELOW = 40;
const DIFF_EXTENSION = '.diff';
const CURSOR_KEYS = ['Home', 'End', 'PageUp', 'PageDown'];
const CURSOR_EVENTS = ['keyup', 'click', 'focus', 'blur', 'select'];
const DIFF_CLASSES = { '+': ' plus', '-': ' minus' };

const editors = [];

export const pageFileEdited = createSignal();

export const reloadEditors = () => editors.forEach((editor) => editor.load());

const isDiff = (path) => path.endsWith(DIFF_EXTENSION);

const contentOf = (path) =>
  isDiff(path) ? diffText(path.slice(0, -DIFF_EXTENSION.length)) : (workspace.files[path] ?? '');

function changedLineIndexes(path) {
  if (!fileExists(path)) return new Set();

  const added = diffFile(path).filter((line) => line.sign === '+');
  return new Set(added.map((line) => line.lineNumber - 1));
}

export function cursorPosition(textarea) {
  const linesBefore = textarea.value.slice(0, textarea.selectionStart).split('\n');

  return { line: linesBefore.length - 1, column: linesBefore.at(-1).length };
}

const movesCursor = (key) => key.startsWith('Arrow') || CURSOR_KEYS.includes(key);

function renderBlockCursor(line, column) {
  const character = escapeHtml(line[column] || ' ');

  return `<span class="block" style="left:${column}ch">${character}</span>`;
}

function renderCode(line, problem) {
  if (!problem) return highlight(line) || ' ';

  const { start, end } = problem;
  const wrongPart = highlight(line.slice(start, end)) || ' ';

  return `${highlight(line.slice(0, start))}<u>${wrongPart}</u>${highlight(line.slice(end))}`;
}

function renderLines({ path, textarea, hasBlockCursor }) {
  const cursor = cursorPosition(textarea);
  const isFocused = document.activeElement === textarea;
  const hasSelection = textarea.selectionStart !== textarea.selectionEnd;
  const changedIndexes = changedLineIndexes(path);
  const problems = problemsIn(path);

  const lines = textarea.value.split('\n').map((line, index) => {
    const isCurrent = index === cursor.line;

    const lineClasses = [
      'ln',
      isCurrent && (isFocused || hasBlockCursor) && 'cur',
      changedIndexes.has(index) && 'mod',
    ];

    const textClass = `t${(isDiff(path) && DIFF_CLASSES[line[0]]) || ''}`;
    const text = isDiff(path) ? escapeHtml(line) : renderCode(line, problems.get(index));
    const showsBlockCursor = hasBlockCursor && isCurrent && !hasSelection;

    return html`
      <div class="${lineClasses.filter(Boolean).join(' ')}" data-n="${index + 1}">
        ${problems.has(index) && problemBadge(1)}
        <span class="${textClass}">${text}</span>
        ${showsBlockCursor && renderBlockCursor(line, cursor.column)}
      </div>
    `;
  });

  const emptyLines = hasBlockCursor ? '<div class="ln no"></div>'.repeat(EMPTY_LINES_BELOW) : '';

  return lines.join('') + emptyLines;
}

export function createCodeEditor(host, { hasBlockCursor = false } = {}) {
  const element = createElement(
    'div',
    'ed',
    html`
      <pre aria-hidden="true"></pre>
      <textarea spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"></textarea>
    `,
  );

  const code = query('pre', element);
  const textarea = query('textarea', element);

  const editor = {
    element,
    textarea,
    file: workspace.pagePath,

    load() {
      const content = contentOf(editor.file);
      if (textarea.value !== content) textarea.value = content;

      textarea.readOnly = isDiff(editor.file);
      textarea.setAttribute('aria-label', editor.file);
      editor.paint();
    },

    open(path) {
      editor.file = path;
      textarea.value = '';
      editor.load();

      element.scrollTop = 0;
      textarea.setSelectionRange(0, 0);
      editor.paint();
    },

    paint() {
      code.innerHTML = renderLines({ path: editor.file, textarea, hasBlockCursor });
    },

    focus() {
      textarea.focus({ preventScroll: true });
    },

    focusWithoutTouch() {
      if (!isTouchDevice) editor.focus();
    },

    goToLine(lineNumber, column = 0) {
      const lines = textarea.value.split('\n');
      const index = clamp(lineNumber, 1, lines.length) - 1;
      const linesBefore = lines.slice(0, index).map((line) => `${line}\n`);
      const position = linesBefore.join('').length + column;

      editor.focusWithoutTouch();
      textarea.setSelectionRange(position, position);
      editor.paint();
      queryAll('.ln', element)[index]?.scrollIntoView({ block: 'nearest' });
    },
  };

  textarea.addEventListener('input', () => {
    workspace.files[editor.file] = textarea.value;
    if (editor.file === workspace.pagePath) pageFileEdited.emit();

    editors.filter((other) => other !== editor).forEach((other) => other.load());
    editor.paint();
    refreshWindows();
  });

  textarea.addEventListener('keydown', (event) => {
    if (movesCursor(event.key)) requestAnimationFrame(editor.paint);
  });

  CURSOR_EVENTS.forEach((name) => textarea.addEventListener(name, editor.paint));

  host.append(element);
  editors.push(editor);

  return editor;
}
