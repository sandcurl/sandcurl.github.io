export const SEPARATOR = null;

export const MENUS = {
  File: [
    { label: 'New File', command: 'newFile' },
    { label: 'New Folder', command: 'newFolder' },
    SEPARATOR,
    { label: 'Save', shortcut: 'ctrl+s', command: 'save' },
    { label: 'Close Tab', shortcut: 'ctrl+w', command: 'closeTab' },
    SEPARATOR,
    { label: 'Settings', shortcut: 'ctrl+o', command: 'settings' },
    SEPARATOR,
    { label: 'Quit', shortcut: 'ctrl+q', command: 'quit' },
  ],
  Edit: [
    { label: 'Undo', shortcut: 'ctrl+z', command: 'undo' },
    { label: 'Redo', shortcut: 'ctrl+y', command: 'redo' },
    SEPARATOR,
    { label: 'Cut', shortcut: 'ctrl+x', command: 'cut' },
    { label: 'Copy', shortcut: 'ctrl+c', command: 'copy' },
    { label: 'Paste', shortcut: 'ctrl+v', command: 'paste' },
    { label: 'Select All', shortcut: 'ctrl+a', command: 'selectAll' },
    { label: 'Select Next Match', shortcut: 'ctrl+n', command: 'nextMatch' },
    SEPARATOR,
    { label: 'Find', shortcut: 'ctrl+f', command: 'find' },
    { label: 'Toggle Comment', shortcut: 'ctrl+_', command: 'toggleComment' },
  ],
  View: [
    { label: 'Hidden Files', command: 'hiddenFiles', option: 'hidden' },
    { label: 'Ignored Files', command: 'ignoredFiles', option: 'ignored' },
    SEPARATOR,
    { label: 'Command Palette', shortcut: 'ctrl+p', command: 'commandPalette' },
    { label: 'Show Git Diff', shortcut: 'ctrl+g', command: 'showDiff' },
    { label: 'Markdown Preview', shortcut: 'ctrl+e', command: 'markdownPreview' },
  ],
  Go: [
    { label: 'Go to File', command: 'goToFile' },
    { label: 'Go to Line', command: 'goToLine' },
    { label: 'Go to Definition', shortcut: 'ctrl+d', command: 'goToDefinition' },
  ],
};

export const MENU_NAMES = Object.keys(MENUS);

export const allMenuItems = () =>
  Object.values(MENUS)
    .flat()
    .filter((item) => item !== SEPARATOR);
