import { highlight } from '../../../shared/code-editor/highlight.js';
import { html } from '../../../shared/dom.js';
import { workspace } from '../../../shared/workspace/workspace.js';
import { pageGraph } from '../window/window.js';

const FIRST_LINE = 3;

const renderLine = (line, index) => html`
  <span class="r" data-n="${FIRST_LINE + index}"><code>${highlight(line)}</code></span>
`;

export function renderPageGraph() {
  const lines = workspace.files[workspace.pagePath]
    .split('\n')
    .slice(FIRST_LINE - 1)
    .filter(Boolean);

  pageGraph.innerHTML = html`
    <div class="card sel" style="left:90px;top:90px;width:520px">
      <header>
        <i>1</i>
        on load
        <button class="edit-at" data-line="${FIRST_LINE}" title="Open in your editor">
          line ${FIRST_LINE}
        </button>
      </header>
      <pre>${lines.map(renderLine)}</pre>
    </div>
  `;
}
