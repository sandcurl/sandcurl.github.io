import { refreshWindows } from '../../../shared/refresh.js';
import { editor } from '../window/window.js';

const editorCommands = {};
const dialogCommands = {};

export const registerCommands = (commands) => Object.assign(editorCommands, commands);

export const registerDialogCommands = (commands) => Object.assign(dialogCommands, commands);

export function runCommand(id, { focusEditor = false } = {}) {
  if (dialogCommands[id]) {
    dialogCommands[id]();
    return;
  }

  if (focusEditor) editor.focus();

  editorCommands[id]();
  refreshWindows();
}
