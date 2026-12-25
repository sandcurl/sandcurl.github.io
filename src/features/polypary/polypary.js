import { prefersReducedMotion } from '../../shared/environment.js';
import {
  leavingTool,
  navigation,
  openInEditor,
  toolWindowOpened,
} from '../../shared/navigation.js';
import { workspace } from '../../shared/workspace/workspace.js';
import { graphFiles, replayGraph } from './files/files.js';
import './files/open-menu.js';
import { stopGraph } from './graph/playback.js';
import { clearSelection } from './graph/selection.js';
import { fitGraph } from './graph/zoom.js';
import { polyparyWindow } from './window/window.js';

const PLAY_DELAY = prefersReducedMotion ? 0 : 480;

function playIfVisible() {
  const showsGraph = graphFiles.current === workspace.graphPath;

  if (navigation.tool === 'polypary' && showsGraph) replayGraph();
}

leavingTool.subscribe(() => {
  stopGraph();
  clearSelection();
});

toolWindowOpened.subscribe((tool) => {
  if (tool !== 'polypary') return;

  fitGraph();
  setTimeout(playIfVisible, PLAY_DELAY);
});

polyparyWindow.addEventListener('click', (event) => {
  const lineButton = event.target.closest('.edit-at');

  if (lineButton) openInEditor(graphFiles.current, Number(lineButton.dataset.line));
});
