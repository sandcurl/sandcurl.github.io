import { html } from '../../../shared/dom.js';
import { CALL_COLORS, CARDS, WIRES } from './graph-data.js';

const LEGEND = [
  { color: CALL_COLORS.direct, label: 'Direct call' },
  { color: CALL_COLORS.conditional, label: 'Conditional call' },
  { color: CALL_COLORS.loop, label: 'Call in a loop' },
];

const renderWire = ({ path, arrow, color, target }) => html`
  <path data-to="${target}" stroke="${color}" d="${path}"/>
  <path data-to="${target}" fill="${color}" d="M${arrow.x} ${arrow.y + 9}l-5 -10h10z"/>
`;

const renderJumpButton = ({ calls, callType = '' }) => html`
  <button class="jump ${callType}" data-jump="${calls}">${calls + 1}</button>
`;

const renderCodeLine = (codeLine, lineNumber) => html`
  <span class="r" data-n="${lineNumber}">
    <code>${codeLine.markup}</code>
    ${codeLine.calls !== undefined && renderJumpButton(codeLine)}
  </span>
`;

function renderCard(card, index) {
  const { name, line, left, top, width, parameters, isExported, code } = card;

  return html`
    <div
      class="card"
      role="button"
      tabindex="0"
      style="left:${left}px;top:${top}px;width:${width}px"
    >
      <header>
        <i>${index + 1}</i>
        ${name}
        ${isExported && '<em>export</em>'}
        <button class="edit-at" data-line="${line}" title="Open in your editor">line ${line}</button>
      </header>
      ${parameters && `<div class="params">${parameters}</div>`}
      <pre>${code.map((codeLine, offset) => renderCodeLine(codeLine, line + 1 + offset))}</pre>
    </div>
  `;
}

const renderLegendItem = ({ color, label }) => html`
  <span>
    <svg viewBox="0 0 26 8" stroke="${color}" aria-hidden="true">
      <path d="M0 4h20"/>
      <path fill="${color}" stroke="none" d="M26 4l-8-4v8z"/>
    </svg>
    ${label}
  </span>
`;

export const graphMarkup = html`
  <div class="graph graph-draw">
    <svg aria-hidden="true">${WIRES.map(renderWire)}</svg>
    ${CARDS.map(renderCard)}
  </div>
`;

export const legendMarkup = html`
  <div class="legend">
    <span><i>1</i>Run order</span>
    ${LEGEND.map(renderLegendItem)}
  </div>
`;
