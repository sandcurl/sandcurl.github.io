import { formatPage } from '../page/page-format.js';
import { INITIAL_PAGE } from '../page/page.js';
import { isInside } from '../paths.js';
import { createSignal } from '../signal.js';
import { GRAPH_SOURCE, README_SOURCE } from './sample-files.js';

const PAGE_PATH = 'src/page.ts';
const GRAPH_PATH = 'src/draw.ts';

const INITIAL_FILES = {
  [PAGE_PATH]: formatPage(INITIAL_PAGE),
  [GRAPH_PATH]: GRAPH_SOURCE,
  'README.md': README_SOURCE,
  '.gitignore': 'dist\n',
  'dist/page.js': 'document.title = "Sandcurl";\n',
};

export const workspace = {
  files: { ...INITIAL_FILES },
  committedFiles: { ...INITIAL_FILES },
  folders: new Set(),
  agentEdits: [],
  unpushedCommits: 0,

  protectedPaths: Object.keys(INITIAL_FILES),
  pagePath: PAGE_PATH,
  graphPath: GRAPH_PATH,
};

export const fileReplaced = createSignal();
export const pathsMoved = createSignal();

export const fileExists = (path) => workspace.files[path] !== undefined;

export const isProtected = (path) =>
  workspace.protectedPaths.some((protectedPath) => isInside(protectedPath, path));

export const listFiles = ({ hidden = false, ignored = false } = {}) =>
  Object.keys(workspace.files).filter(
    (path) => (hidden || !path.startsWith('.')) && (ignored || !path.startsWith('dist/')),
  );

export const listPaths = (options) => [
  ...listFiles(options),
  ...[...workspace.folders].map((folder) => `${folder}/`),
];

export function fileStatus(path) {
  if (workspace.committedFiles[path] === undefined) return 'A';

  return workspace.files[path] === workspace.committedFiles[path] ? '' : 'M';
}

export const changedFiles = () => listFiles({ hidden: true }).filter(fileStatus);
