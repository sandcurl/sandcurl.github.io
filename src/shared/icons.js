import { html } from './dom.js';

const lineIcon = (path) => html`
  <svg class="ic" viewBox="0 0 16 16" aria-hidden="true"><path d="${path}"/></svg>
`;

const solidIcon = (className, paths) => html`
  <svg class="${className}" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    ${paths}
  </svg>
`;

export const icons = {
  typescript: solidIcon('fi ts', [
    '<path opacity=".2" d="M8 1C2.24 1 1 2.24 1 8s1.24 7 7 7 7-1.24 7-7-1.24-7-7-7"/>',
    '<path d="M8.1 9.64h.95c.04.62.28.76 1.28.76s1.2-.14 1.2-.85c0-.66-.2-.85-1.2-1.07-1.79-.38-2.18-.7-2.18-1.86C8.15 5.3 8.54 5 10.31 5c1.67 0 2.04.26 2.07 1.42h-.95c-.02-.43-.23-.53-1.1-.53-1 0-1.22.14-1.22.74 0 .52.22.7 1.24.92 1.76.38 2.15.73 2.15 2 0 1.44-.4 1.75-2.24 1.75-1.8 0-2.18-.3-2.15-1.66m-3 1.57V5.99H3.5v-.9h4.21v.9H6.1v5.22z"/>',
  ]),
  markdown: solidIcon('fi md', [
    '<path d="M1 12V4h2l2 2.5L7 4h2v8H7V7.5l-2 2-2-2V12zm9-3 3 3.5L16 9h-2V4h-2v5z"/>',
  ]),
  openFolder: solidIcon('fi', [
    '<path d="M14.26 6a1.5 1.5 0 0 1 1.43 1.93l-1.39 4.65A2 2 0 0 1 12.38 14H2.46a2 2 0 0 1-1.93-2.52L1.72 7.1A1.5 1.5 0 0 1 3.17 6z"/>',
    '<path opacity=".5" d="M4.59 2a2 2 0 0 1 1.02.28l1.8 1.08a1 1 0 0 0 .5.14H12A2 2 0 0 1 13.94 5H3.17A2.5 2.5 0 0 0 .75 6.85L0 9.62V4a2 2 0 0 1 2-2z"/>',
  ]),
  chevronDown: lineIcon('M4 6l4 4 4-4'),
  chevronRight: lineIcon('M6 4l4 4-4 4'),
  close: lineIcon('M4.5 4.5l7 7M11.500 4.500l-7 7'),
  command: lineIcon(
    'M6.4 6.4V4.800A1.600 1.600 0 1 0 4.800 6.400H11.200A1.600 1.600 0 1 0 9.600 4.800V11.200A1.600 1.600 0 1 0 11.200 9.600H4.800A1.600 1.600 0 1 0 6.400 11.200Z',
  ),
  branch: lineIcon(
    'M4 5.500v5M4 5.500a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400zM4 13.900a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400zM12 5.500a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400zM12 5.500v1a2 2 0 0 1-2 2H4',
  ),
  sidebar: lineIcon('M2 3h12v10H2zM6 3v10'),
  expand: lineIcon('M9 3h4v4M7 13H3V9M13 3L9 7M3 13l4-4'),
  prompt: lineIcon('M3 4l4 4-4 4M8.500 12.500H13'),
  code: lineIcon('M5.500 4.500L2 8l3.500 3.500M10.500 4.500L14 8l-3.500 3.500M9 3.500l-2 9'),
  splitView: lineIcon('M2 3h12v10H2zM8 3v10M4 6h2M4 8.500h2M10 6h2M10 8.500h2'),
  chat: lineIcon('M2.500 3h11v8H9l-2.500 2.300V11h-4z'),
  folder: lineIcon('M2 3.500h4.500L8 5h6v8H2z'),
  search: lineIcon('M7 11.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM10.500 10.500L14 14'),
  terminal: lineIcon('M2 3h12v10H2zM4.500 6l2 2-2 2M8.500 10H11'),
  cube: lineIcon(
    'M8 1.800l5.500 3v6.400L8 14.200l-5.500-3V4.800zM2.500 4.800L8 8l5.500-3.200M8 8v6.200',
  ),
  settings: lineIcon(
    'M8 1.800l5.400 3.100v6.200L8 14.200l-5.400-3.100V4.900zM8 10.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400z',
  ),
  plus: lineIcon('M8 3v10M3 8h10'),
  sliders: lineIcon(
    'M2 5h7M12.500 5H14M2 11h1.500M7 11h7M10.700 6.700a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400zM5.200 12.700a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400z',
  ),
  arrowLeft: lineIcon('M13 8H3M7 4L3 8l4 4'),
  arrowRight: lineIcon('M3 8h10M9 4l4 4-4 4'),
  enter: lineIcon('M13.500 4v4.500H3M6 5.500l-3 3 3 3'),
  undo: lineIcon('M6 3L3 6l3 3M3 6h6.500a3.500 3.500 0 0 1 0 7H7'),
  check: lineIcon('M3 8.500l3.200 3.200L13 4.500'),
  diff: lineIcon('M8 3v6M5 6h6M5 12h6'),
  eye: lineIcon(
    'M1.500 8S4 3.500 8 3.500 14.500 8 14.500 8 12 12.500 8 12.500 1.500 8 1.500 8zM8 9.800a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600z',
  ),
  fold: lineIcon('M5 2.500l3 3 3-3M5 13.500l3-3 3 3'),
  unfold: lineIcon('M5 5.500l3-3 3 3M5 10.500l3 3 3-3'),
  dots: lineIcon('M3.500 8h.01M8 8h.01M12.500 8h.01'),
  file: lineIcon('M4 2h5l3 3v9H4zM9 2v3h3'),
  newFolder: lineIcon('M2 3.500h4.500L8 5h6v8H2zM8 7.200v4M6 9.200h4'),
  pencil: lineIcon('M3 13l.7-3L11 2.700 13.300 5 6 12.300z'),
  trash: lineIcon('M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.5 9h6l.5-9'),
  sparkle: lineIcon('M8 2l1.500 4.500L14 8l-4.500 1.500L8 14l-1.500-4.500L2 8l4.500-1.500z'),
  arrowUp: lineIcon('M8 13V3M4 7l4-4 4 4'),
  openFile: lineIcon('M7 3H3v10h10V9M9.500 2.500h4v4M13.500 2.500L7.500 8.500'),
  minus: lineIcon('M3 8h10'),
};

const plainFileIcon = icons.file.replace('class="ic"', 'class="ic fi"');

export function fileIcon(path) {
  if (/\.(ts|js)/.test(path)) return icons.typescript;
  if (/\.md/.test(path)) return icons.markdown;

  return plainFileIcon;
}

export const windowControls = html`
  <div class="lights">
    <button class="shut" aria-label="Close"></button>
    <button class="min" aria-label="Minimise"></button>
    <button class="zoom-win" aria-label="Expand"></button>
  </div>
`;
