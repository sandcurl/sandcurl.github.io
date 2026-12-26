import { pageProblems } from '../../../shared/page/page-problems.js';
import { diffText } from '../../../shared/workspace/diff.js';
import {
  changedFiles,
  fileStatus,
  listFiles,
  workspace,
} from '../../../shared/workspace/workspace.js';
import { worktrees } from '../../../shared/workspace/worktrees.js';

const listProject = () => [...new Set(listFiles().map((path) => path.split('/')[0]))].join('  ');

const showStatus = () =>
  changedFiles()
    .map((path) => (fileStatus(path) === 'A' ? `?? ${path}` : ` M ${path}`))
    .join('\n');

const listBranches = () =>
  Object.keys(worktrees.snapshots)
    .map((name) => `${name === worktrees.current ? '*' : ' '} ${name}`)
    .join('\n');

function runTests() {
  if (!pageProblems.size) return '\n ✓ src/page.ts (5 values)\n';

  return [...pageProblems]
    .map(([lineIndex, { message }]) => `${workspace.pagePath}:${lineIndex + 1} - error: ${message}`)
    .join('\n');
}

const COMMANDS = {
  ls: listProject,
  'git status -s': showStatus,
  'git diff': () => changedFiles().map(diffText).join('\n'),
  'git branch': listBranches,
  'npm test': runTests,
  'npm run dev': () => `\n  VITE ready\n\n  ➜  Local:   ${location.origin}/\n`,
  help: () => [...Object.keys(COMMANDS), 'cat <file>', 'clear'].join('\n'),
};

export function runTerminalCommand(command) {
  if (!command) return '';
  if (Object.hasOwn(COMMANDS, command)) return COMMANDS[command]();

  const [, path] = command.match(/^cat (\S+)$/) ?? [];
  if (path) return workspace.files[path] ?? `cat: ${path}: No such file or directory`;

  return `command not found: ${command}. Type help for a list.`;
}
