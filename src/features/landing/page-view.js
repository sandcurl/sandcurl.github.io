import { prefersReducedMotion } from '../../shared/environment.js';
import { resetPage } from '../../shared/page/page-file.js';
import {
  hasLongTitle,
  isInitialPage,
  page,
  pageChanged,
  TOOL_IDS,
} from '../../shared/page/page.js';
import { headline, resetButton, toolList, toolRows } from './elements.js';

const LONG_TITLE_SCALE = 0.8;

const REORDER_ANIMATION = {
  duration: 380,
  easing: 'cubic-bezier(.77,0,.175,1)',
};

function paintPage() {
  const { style } = document.documentElement;

  style.setProperty('--bg', page.background);
  style.setProperty('--fg', page.text);
  style.setProperty('--size', page.size * (hasLongTitle() ? LONG_TITLE_SCALE : 1));
}

function slideFrom(row, previousTop) {
  const distance = previousTop - row.offsetTop;
  if (!distance) return;

  row.animate(
    [{ transform: `translateY(${distance}px)` }, { transform: 'none' }],
    REORDER_ANIMATION,
  );
}

function orderRows() {
  const hiddenTools = TOOL_IDS.filter((id) => !page.order.includes(id));
  const rows = [...page.order, ...hiddenTools].map((id) => toolRows[id]);

  const isAlreadyInOrder = rows.every((row, index) => toolList.children[index] === row);
  if (isAlreadyInOrder) return;

  const previousTops = rows.map((row) => row.offsetTop);
  toolList.append(...rows);

  if (prefersReducedMotion) return;
  rows.forEach((row, index) => slideFrom(row, previousTops[index]));
}

pageChanged.subscribe(() => {
  paintPage();
  headline.textContent = page.title;

  TOOL_IDS.forEach((id) => {
    toolRows[id].hidden = !page.order.includes(id);
  });

  orderRows();
  resetButton.hidden = isInitialPage();
});

resetButton.onclick = resetPage;
