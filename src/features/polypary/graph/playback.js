import { queryAll } from '../../../shared/dom.js';
import { prefersReducedMotion } from '../../../shared/environment.js';
import { hasLongTitle, page } from '../../../shared/page/page.js';
import { wait } from '../../../shared/timing.js';
import { graphStepChanged, graphStopped, toolActivity } from '../../../shared/tool-activity.js';
import { canvas, drawGraph } from '../window/window.js';
import { CARD } from './graph-data.js';

const DRAW_STEP_DELAY = 260;
const STEP_DELAY = 430;
const SCROLL_TOLERANCE = 4;

const LOGO_BLOCK_BY_CARD = {
  [CARD.draw]: 0,
  [CARD.headline]: 1,
  [CARD.shrink]: 1,
  [CARD.row]: 2,
};

const cards = queryAll('.card', drawGraph);

let currentRun = 0;

const clearRunningCard = () => cards.forEach((card) => card.classList.remove('run'));

function finishRun() {
  toolActivity.isGraphPlaying = false;
  graphStopped.emit();
}

export function stopGraph() {
  currentRun++;

  if (toolActivity.isGraphPlaying) finishRun();
  clearRunningCard();
}

function scrollToCard(card) {
  const isOverflowing =
    canvas.scrollWidth > canvas.clientWidth + SCROLL_TOLERANCE ||
    canvas.scrollHeight > canvas.clientHeight + SCROLL_TOLERANCE;
  if (!isOverflowing) return;

  const cardBox = card.getBoundingClientRect();
  const canvasBox = canvas.getBoundingClientRect();

  canvas.scrollBy({
    left: cardBox.x + cardBox.width / 2 - canvasBox.x - canvasBox.width / 2,
    top: cardBox.y + cardBox.height / 2 - canvasBox.y - canvasBox.height / 2,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}

function showStep(cardIndex) {
  cards.forEach((card, index) => card.classList.toggle('run', index === cardIndex));

  graphStepChanged.emit(LOGO_BLOCK_BY_CARD[cardIndex]);
  scrollToCard(cards[cardIndex]);
}

const runOrder = () => [
  CARD.draw,
  CARD.headline,
  ...(hasLongTitle() ? [CARD.shrink, CARD.headline] : []),
  ...page.order.flatMap(() => [CARD.draw, CARD.row]),
];

export async function playGraph() {
  stopGraph();

  const run = currentRun;
  toolActivity.isGraphPlaying = true;

  for (const cardIndex of runOrder()) {
    showStep(cardIndex);
    await wait(cardIndex === CARD.draw ? DRAW_STEP_DELAY : STEP_DELAY);

    if (run !== currentRun) return;
  }

  clearRunningCard();
  finishRun();
}
