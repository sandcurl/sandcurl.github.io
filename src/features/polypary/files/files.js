import { html, query, queryAll } from '../../../shared/dom.js';
import { fileIcon } from '../../../shared/icons.js';
import { navigation } from '../../../shared/navigation.js';
import { pageChanged } from '../../../shared/page/page.js';
import { baseName } from '../../../shared/paths.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { pathsMoved, workspace } from '../../../shared/workspace/workspace.js';
import { playGraph, stopGraph } from '../graph/playback.js';
import { clearSelection } from '../graph/selection.js';
import { fitGraph } from '../graph/zoom.js';
import { renderPageGraph } from '../page-graph/page-graph.js';
import { drawGraph, pageGraph, polyparyWindow } from '../window/window.js';

export const graphFiles = {
  current: workspace.graphPath,
  all: [workspace.graphPath, workspace.pagePath],
  tabs: [workspace.graphPath],
};

const fileLabel = (path) => fileIcon(path) + baseName(path);

const renderFile = (path) => html`
  <button class="pfile" data-pf="${path}" aria-current="${String(path === graphFiles.current)}">
    ${fileLabel(path)}
  </button>
`;

const renderTab = (path) => html`
  <span class="ptab${path === graphFiles.current && ' sel'}">
    <button data-pf="${path}">${fileLabel(path)}</button>
    <button class="x" data-px="${path}" aria-label="Close ${baseName(path)}">
      ${icons.close}
    </button>
  </span>
`;

function closeGraphTab(path) {
  graphFiles.tabs = graphFiles.tabs.filter((tab) => tab !== path);

  if (path === graphFiles.current) openGraphFile(graphFiles.tabs.at(-1) || '');
  else renderFiles();
}

function renderFiles() {
  query('.pfiles', polyparyWindow).innerHTML = graphFiles.all.map(renderFile).join('');
  query('.ptabs', polyparyWindow).innerHTML = graphFiles.tabs.map(renderTab).join('');

  queryAll('[data-pf]', polyparyWindow).forEach((button) => {
    button.onclick = () => openGraphFile(button.dataset.pf);
  });

  queryAll('[data-px]', polyparyWindow).forEach((button) => {
    button.onclick = () => closeGraphTab(button.dataset.px);
  });
}

export function replayGraph() {
  clearSelection();
  playGraph();
}

export function openGraphFile(path) {
  graphFiles.current = path;
  if (path && !graphFiles.tabs.includes(path)) graphFiles.tabs.push(path);

  stopGraph();
  clearSelection();
  renderFiles();

  const showsDrawGraph = path === workspace.graphPath;
  const showsPageGraph = path === workspace.pagePath;

  drawGraph.hidden = !showsDrawGraph;
  pageGraph.hidden = !showsPageGraph;
  query('.pempty', polyparyWindow).hidden = path !== '';
  query('.legend', polyparyWindow).hidden = !showsDrawGraph;

  if (showsPageGraph) renderPageGraph();
  fitGraph();
  if (showsDrawGraph && navigation.tool === 'polypary') replayGraph();
}

pageChanged.subscribe(() => {
  if (graphFiles.current === workspace.pagePath) renderPageGraph();
});

pathsMoved.subscribe((toNewPath) => {
  graphFiles.current = toNewPath(graphFiles.current);
  graphFiles.all = graphFiles.all.map(toNewPath);
  graphFiles.tabs = graphFiles.tabs.map(toNewPath);
  renderFiles();
});

renderFiles();
