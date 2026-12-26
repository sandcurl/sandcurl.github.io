import { fileIcon } from '../../../shared/icons.js';
import { baseName } from '../../../shared/paths.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { changedFiles, listFiles, workspace } from '../../../shared/workspace/workspace.js';
import { openFile, openFileAtLine } from '../files/open-files.js';
import { openReview } from '../review/review-state.js';
import { startSessionAndFocus } from '../sessions/session-tabs.js';
import { openSession, sessions } from '../sessions/sessions.js';

const MAX_RESULTS = 24;

export const SCOPES = ['Everything', 'Files', 'Code', 'Sessions', 'Commands'];

const includesText = (text, searchText) => text.toLowerCase().includes(searchText);

function findFiles(searchText, scope) {
  const changed = changedFiles();
  const isSuggested = (path) => !searchText && changed.includes(path);

  const isMatch = (path) => {
    if (searchText) return includesText(path, searchText);

    return scope === 'Files' || !changed.length || changed.includes(path);
  };

  return listFiles()
    .filter(isMatch)
    .sort((first, second) => isSuggested(second) - isSuggested(first))
    .map((path) => ({
      scope: 'Files',
      group: isSuggested(path) ? 'Agent changed' : 'Files',
      icon: fileIcon(path),
      title: baseName(path),
      detail: path,
      path,
      run: () => openFile(path),
    }));
}

function findCode(searchText) {
  if (!searchText) return [];

  const findInFile = (path) =>
    workspace.files[path].split('\n').flatMap((line, index) => {
      if (!includesText(line, searchText)) return [];

      return {
        scope: 'Code',
        group: 'In code',
        icon: icons.codeLines,
        title: line.trim(),
        detail: `${baseName(path)}:${index + 1}`,
        path,
        lineNumber: index + 1,
        run: () => openFileAtLine(path, index + 1),
      };
    });

  return listFiles().flatMap(findInFile);
}

const findSessions = (searchText) =>
  sessions.all
    .filter((session) => includesText(session.title, searchText))
    .map((session) => ({
      scope: 'Sessions',
      group: searchText ? 'Sessions' : 'Recent sessions',
      icon: icons.chat,
      title: session.title,
      detail: '',
      run: () => openSession(session),
    }));

function findCommands(searchText) {
  const commands = [
    {
      icon: icons.plus,
      title: 'New session',
      detail: 'Start a fresh task in this project',
      run: startSessionAndFocus,
    },
    {
      icon: icons.review,
      title: 'Review changes',
      detail: `${changedFiles().length} files changed`,
      run: openReview,
    },
  ];

  return commands
    .filter((command) => includesText(command.title, searchText))
    .map((command) => ({
      scope: 'Commands',
      group: 'Commands',
      ...command,
    }));
}

export function findResults(query, scope) {
  const searchText = query.trim().toLowerCase();

  const results = [
    ...findFiles(searchText, scope),
    ...findCode(searchText),
    ...findSessions(searchText),
    ...findCommands(searchText),
  ];

  return results
    .filter((result) => scope === 'Everything' || result.scope === scope)
    .slice(0, MAX_RESULTS);
}
