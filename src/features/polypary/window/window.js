import { html, query, queryAll } from '../../../shared/dom.js';
import { windowControls } from '../../../shared/icons.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { graphMarkup, legendMarkup } from '../graph/graph-markup.js';

const sidebar = html`
  <div class="pside">
    <div class="ptop">
      ${windowControls}
      <button class="pside-btn" aria-label="Hide sidebar" title="Hide sidebar">
        ${icons.sidebar}
      </button>
    </div>
    <div class="pfiles"></div>
  </div>
`;

const actions = html`
  <div class="pactions">
    <button class="popen" aria-label="Open a file or folder" title="Open a file or folder">${icons.openFolder}</button>
    <button class="zout" aria-label="Zoom out" title="Zoom out">${icons.minus}</button>
    <button class="zin" aria-label="Zoom in" title="Zoom in">${icons.plus}</button>
    <button class="zfit" aria-label="Show everything" title="Show everything">
      ${icons.fit}
    </button>
  </div>
`;

const toolbar = html`
  <div class="pbar">
    <button class="pside-btn pshow" aria-label="Show sidebar" title="Show sidebar" hidden>
      ${icons.sidebar}
    </button>
    <div class="ptabs"></div>
    ${actions}
  </div>
`;

export const polyparyWindow = query('#w-polypary');

polyparyWindow.innerHTML = html`
  ${sidebar}
  <div class="pmain">
    ${toolbar}
    <div class="canvas">
      ${graphMarkup}
      <div class="graph graph-page" hidden></div>
      <p class="pempty" hidden>Open a file to draw it</p>
    </div>
    ${legendMarkup}
  </div>
`;

export const canvas = query('.canvas', polyparyWindow);
export const drawGraph = query('.graph-draw', polyparyWindow);
export const pageGraph = query('.graph-page', polyparyWindow);

const showSidebarButton = query('.pshow', polyparyWindow);

queryAll('.pside-btn', polyparyWindow).forEach((button) => {
  button.onclick = () => {
    const isCollapsed = query('.pside', polyparyWindow).classList.toggle('collapsed');

    showSidebarButton.hidden = !isCollapsed;
  };
});
