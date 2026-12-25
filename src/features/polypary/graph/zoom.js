import { query } from '../../../shared/dom.js';
import { clamp } from '../../../shared/numbers.js';
import { canvas, drawGraph, pageGraph, polyparyWindow } from '../window/window.js';

const GRAPH_WIDTH = 700;
const GRAPH_HEIGHT = 566;
const HORIZONTAL_PADDING = 36;
const VERTICAL_PADDING = 30;
const MIN_FIT = 0.4;
const MAX_FIT = 1.15;
const MIN_ZOOM = 0.6;
const MAX_ZOOM = 2;

let zoom = 1;

export function fitGraph() {
  const fit = Math.min(
    (canvas.clientWidth - HORIZONTAL_PADDING) / GRAPH_WIDTH,
    (canvas.clientHeight - VERTICAL_PADDING) / GRAPH_HEIGHT,
  );
  const scale = clamp(fit, MIN_FIT, MAX_FIT) * zoom;

  drawGraph.style.zoom = scale;
  pageGraph.style.zoom = scale;
}

function setZoom(nextZoom) {
  zoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);
  fitGraph();
}

query('.zout', polyparyWindow).onclick = () => setZoom(zoom * 0.8);
query('.zin', polyparyWindow).onclick = () => setZoom(zoom * 1.25);
query('.zfit', polyparyWindow).onclick = () => setZoom(1);

new ResizeObserver(fitGraph).observe(canvas);
