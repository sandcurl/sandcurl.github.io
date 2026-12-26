// From Pierre (github.com/pierrecomputer/icons), licence in public/pierre-icons-license.txt.
// Changed to take the text colour, and some are turned to point another way.
// The agent icon is Pierre's rounded square with Bo's eyes inside.
const files = import.meta.glob('./*.svg', { query: '?raw', import: 'default', eager: true });

const icon = (name) =>
  files[`./${name}.svg`].replace('<svg', '<svg class="ic solid" aria-hidden="true"');

export const icons = {
  agent: icon('agent'),
  archive: icon('box-tape'),
  arrowLeft: icon('arrow-left'),
  arrowRight: icon('arrow-right'),
  arrowUp: icon('arrow-up'),
  branch: icon('branch'),
  chat: icon('comment'),
  check: icon('check'),
  chevronDown: icon('chevron-down'),
  chevronRight: icon('chevron-right'),
  close: icon('x'),
  code: icon('code'),
  codeLines: icon('code-block'),
  dots: icon('ellipsis'),
  download: icon('download'),
  file: icon('file-text'),
  fit: icon('arrows-expand'),
  fold: icon('chevrons-close'),
  folder: icon('folder'),
  github: icon('github'),
  minus: icon('minus'),
  newFolder: icon('folder-plus'),
  openFolder: icon('folder-open'),
  pencil: icon('pencil'),
  plus: icon('plus'),
  review: icon('diffstat'),
  search: icon('search'),
  settings: icon('gear'),
  sidebar: icon('sidebar-left'),
  skill: icon('extensions'),
  splitView: icon('sidebar-right'),
  switches: icon('switches'),
  terminal: icon('terminal'),
  trash: icon('trash'),
  undo: icon('reply'),
  unfold: icon('chevrons'),
};
