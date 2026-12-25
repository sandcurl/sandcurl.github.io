import { escapeHtml } from '../../../shared/dom.js';
import { fileIcon } from '../../../shared/icons.js';
import { baseName } from '../../../shared/paths.js';
import { listFiles, workspace } from '../../../shared/workspace/workspace.js';
import { runCommand } from '../commands/commands.js';
import { allMenuItems } from '../menu-bar/menus.js';
import { openFile, openFileAtLine, tabs } from '../tabs/tabs.js';
import { editor } from '../window/window.js';

const SYMBOL = /\b(function|const) \w+ ?[=:(]/;

const includesText = (text, searchText) => text.toLowerCase().includes(searchText.toLowerCase());

const fileResult = (path) => ({
  label: fileIcon(path) + escapeHtml(path),
  run: () => openFile(path),
});

const lineResult = (path, line, index) => ({
  label: `${escapeHtml(line.trim())}<kbd>${baseName(path)}:${index + 1}</kbd>`,
  run: () => openFileAtLine(path, index + 1),
});

const findLines = (paths, isMatch) =>
  paths.flatMap((path) =>
    workspace.files[path]
      .split('\n')
      .flatMap((line, index) => (isMatch(line) ? [lineResult(path, line, index)] : [])),
  );

const findFiles = (searchText) =>
  listFiles()
    .filter((path) => includesText(path, searchText.trim()))
    .map(fileResult);

const findTabs = (searchText) =>
  tabs.paths.filter((path) => includesText(path, searchText.trim())).map(fileResult);

const findSymbols = (searchText) =>
  findLines(listFiles(), (line) => SYMBOL.test(line) && includesText(line, searchText.trim()));

function findText(searchText) {
  const [, folder = '', text] = searchText.match(/^(\S+\/ )?(.*)$/);
  if (!text) return [];

  const paths = listFiles().filter((path) => path.startsWith(folder.trim()));

  return findLines(paths, (line) => includesText(line, text));
}

const findCommands = (searchText) =>
  allMenuItems()
    .filter((item) => item.command !== 'commandPalette')
    .filter((item) => includesText(item.label, searchText.trim()))
    .map(({ label, shortcut = '', command }) => ({
      label: `${label}<kbd>${shortcut}</kbd>`,
      run: () => runCommand(command),
    }));

function findLineNumber(searchText) {
  const lineNumber = parseInt(searchText, 10);
  const lineCount = editor.textarea.value.split('\n').length;

  if (!(lineNumber >= 1)) return [{ label: `Type a line number, 1 to ${lineCount}` }];

  return [
    {
      label: `Go to line ${Math.min(lineNumber, lineCount)}`,
      run: () => editor.goToLine(lineNumber),
    },
  ];
}

const SEARCH_BY_PREFIX = {
  '%': findText,
  '@': findSymbols,
  '>': findCommands,
  '#': findTabs,
  ':': findLineNumber,
};

export function findResults(query) {
  const search = SEARCH_BY_PREFIX[query[0]];

  return search ? search(query.slice(1)) : findFiles(query);
}
