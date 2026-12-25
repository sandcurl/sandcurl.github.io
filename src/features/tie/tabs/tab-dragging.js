import { refreshWindows } from '../../../shared/refresh.js';
import { startDrag } from '../window/drag.js';
import { openFile, tabs, tabStrip } from './tabs.js';

const tabIndex = (element) => [...tabStrip.children].indexOf(element?.closest('.ttabs > span'));

function moveTab(path, targetIndex) {
  const index = tabs.paths.indexOf(path);

  tabs.paths.splice(index, 1);
  tabs.paths.splice(targetIndex, 0, path);
  refreshWindows();
}

function hasPassedMiddle(pointerX, targetIndex, currentIndex) {
  const box = tabStrip.children[targetIndex].getBoundingClientRect();
  const middle = box.x + box.width / 2;

  return targetIndex > currentIndex ? pointerX >= middle : pointerX <= middle;
}

tabStrip.addEventListener('pointerdown', (event) => {
  const startIndex = tabIndex(event.target);
  const isCloseButton = event.target.closest('.x');
  if (event.button !== 0 || startIndex < 0 || isCloseButton) return;

  event.preventDefault();

  const path = tabs.paths[startIndex];
  openFile(path);

  startDrag(event, {
    onMove(moveEvent, elementBelow) {
      const targetIndex = tabIndex(elementBelow);
      const currentIndex = tabs.paths.indexOf(path);
      if (targetIndex < 0 || targetIndex === currentIndex) return;

      if (hasPassedMiddle(moveEvent.clientX, targetIndex, currentIndex)) {
        moveTab(path, targetIndex);
      }
    },
  });
});
