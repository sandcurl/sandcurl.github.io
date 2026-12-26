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
  expand: lineIcon('M9 3h4v4M7 13H3V9M13 3L9 7M3 13l4-4'),
  prompt: lineIcon('M3 4l4 4-4 4M8.500 12.500H13'),
  code: lineIcon('M5.500 4.500L2 8l3.500 3.500M10.500 4.500L14 8l-3.500 3.500M9 3.500l-2 9'),
  search: lineIcon('M7 11.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM10.500 10.500L14 14'),
  arrowLeft: lineIcon('M13 8H3M7 4L3 8l4 4'),
  eye: lineIcon(
    'M1.500 8S4 3.500 8 3.500 14.500 8 14.500 8 12 12.500 8 12.500 1.500 8 1.500 8zM8 9.800a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600z',
  ),
  problem: lineIcon(
    'M8 14A6 6 0 1 0 8 2a6 6 0 0 0 0 12zM6 6l4 4M10 6l-4 4',
  ),
  file: lineIcon('M4 2h5l3 3v9H4zM9 2v3h3'),
};

export const problemBadge = (count) => html`
  <span class="problem-badge">${icons.problem}${count}</span>
`;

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
