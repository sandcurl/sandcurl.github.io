import { queryAll } from '../../../shared/dom.js';
import { highlightOnPage } from '../../../shared/page/page-highlight.js';
import { canvas, drawGraph } from '../window/window.js';
import { CARDS } from './graph-data.js';
import { stopGraph } from './playback.js';

const NO_CARD = -1;

const cards = queryAll('.card', drawGraph);
const wires = queryAll('svg path', drawGraph);

let selectedIndex = NO_CARD;

function selectCard(index) {
  const selectedCard = CARDS[index];
  const isRelated = (card) => card === index || selectedCard.callers.includes(card);

  selectedIndex = index;

  cards.forEach((card, cardIndex) => {
    card.classList.toggle('sel', cardIndex === index);
    card.classList.toggle('faint', !!selectedCard && !isRelated(cardIndex));
  });

  wires.forEach((wire) => {
    wire.classList.toggle('faint', !!selectedCard && !isRelated(Number(wire.dataset.to)));
  });

  highlightOnPage(selectedCard?.pageSelector);
}

export const clearSelection = () => selectCard(NO_CARD);

function toggleCard(index) {
  stopGraph();
  selectCard(selectedIndex === index ? NO_CARD : index);
}

cards.forEach((card, index) => {
  card.onclick = (event) => {
    if (event.target.closest('.edit-at')) return;

    const link = event.target.closest('[data-jump]');
    if (!link) {
      toggleCard(index);
      return;
    }

    stopGraph();
    selectCard(Number(link.dataset.jump));
  };

  card.onkeydown = (event) => {
    const isActivation = event.key === 'Enter' || event.key === ' ';
    if (event.target !== card || !isActivation) return;

    event.preventDefault();
    toggleCard(index);
  };
});

canvas.onclick = (event) => {
  if (event.target.closest('.card')) return;

  stopGraph();
  clearSelection();
};
