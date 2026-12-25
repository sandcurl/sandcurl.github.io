import { html } from '../../../shared/dom.js';

export const renderSegments = (labels, selectedIndex, className = '') => html`
  <div class="seg ${className}">
    ${labels.map(
      (label, index) => `<button aria-pressed="${index === selectedIndex}">${label}</button>`,
    )}
  </div>
`;
