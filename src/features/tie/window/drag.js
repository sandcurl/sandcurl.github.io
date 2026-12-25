import { tieWindow } from './window.js';

const DRAG_THRESHOLD = 4;
const DRAG_EVENTS = ['pointermove', 'pointerup', 'pointercancel', 'keydown'];

function ignoreNextClick() {
  const ignoreClick = (event) => event.stopPropagation();

  addEventListener('click', ignoreClick, { capture: true, once: true });
  setTimeout(() => removeEventListener('click', ignoreClick, true));
}

export function startDrag(startEvent, { onMove, onEnd }) {
  let isDragging = false;

  const finish = (event) => {
    DRAG_EVENTS.forEach((name) => removeEventListener(name, handleEvent, true));
    if (!isDragging) return;

    tieWindow.classList.remove('dragging');
    ignoreNextClick();
    onEnd?.({ isDropped: event.type === 'pointerup' });
  };

  const move = (event) => {
    const distance = Math.hypot(
      event.clientX - startEvent.clientX,
      event.clientY - startEvent.clientY,
    );

    isDragging ||= distance > DRAG_THRESHOLD;
    if (!isDragging) return;

    tieWindow.classList.add('dragging');
    onMove(event, document.elementFromPoint(event.clientX, event.clientY));
  };

  function handleEvent(event) {
    if (event.type === 'pointermove') {
      move(event);
      return;
    }

    if (event.type === 'keydown') {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
    }

    finish(event);
  }

  DRAG_EVENTS.forEach((name) => addEventListener(name, handleEvent, true));
}
