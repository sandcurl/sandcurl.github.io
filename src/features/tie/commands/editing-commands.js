import { closeTool } from '../../../shared/navigation.js';
import { listFiles, workspace } from '../../../shared/workspace/workspace.js';
import { showNotice } from '../status-bar/notice.js';
import { openFileAtLine } from '../tabs/tabs.js';
import { editor } from '../window/window.js';
import { registerCommands, registerDialogCommands } from './commands.js';

const { textarea } = editor;

function toggleComment() {
  if (textarea.readOnly || !editor.file) return;

  const position = textarea.selectionStart;
  const lines = textarea.value.split('\n');
  const index = textarea.value.slice(0, position).split('\n').length - 1;
  const line = lines[index];

  lines[index] = /^\s*\/\/ /.test(line) ? line.replace('// ', '') : line.replace(/^(\s*)/, '$1// ');

  textarea.value = lines.join('\n');
  textarea.setSelectionRange(position, position);
  textarea.dispatchEvent(new Event('input'));
}

export function wordAtCursor() {
  const { value, selectionStart, selectionEnd } = textarea;
  if (selectionStart !== selectionEnd) return value.slice(selectionStart, selectionEnd);

  const [before] = value.slice(0, selectionStart).match(/\w*$/);
  const [after] = value.slice(selectionStart).match(/^\w*/);

  return before + after;
}

export function findDefinition(word) {
  if (!/^\w+$/.test(word)) return null;

  const definition = new RegExp(`(function|const) ${word}\\b`);
  const path = listFiles().find((file) => definition.test(workspace.files[file]));
  if (!path) return null;

  const lines = workspace.files[path].split('\n');
  return { path, lineNumber: lines.findIndex((line) => definition.test(line)) + 1 };
}

function goToDefinition() {
  const definition = findDefinition(wordAtCursor());

  if (definition) openFileAtLine(definition.path, definition.lineNumber);
  else showNotice('No definition found');
}

function paste() {
  navigator.clipboard?.readText().then(
    (text) => document.execCommand('insertText', false, text),
    () => showNotice('Press ctrl+v to paste'),
  );
}

registerDialogCommands({ quit: closeTool });

registerCommands({
  goToDefinition,
  paste,
  toggleComment,

  undo: () => document.execCommand('undo'),
  redo: () => document.execCommand('redo'),
  cut: () => document.execCommand('cut'),
  copy: () => document.execCommand('copy'),

  selectAll() {
    textarea.select();
    editor.paint();
  },
});
