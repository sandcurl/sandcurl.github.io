import { navigation, openTool, toolChanged } from '../../shared/navigation.js';
import { TOOL_IDS } from '../../shared/page/page.js';
import { toolLinks } from './elements.js';
import { LOGO_MARKUP } from './logos/logo-markup.js';

let isUsingKeyboard = false;

const opensNewTab = (event) =>
  event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0;

TOOL_IDS.forEach((id) => {
  const link = toolLinks[id];

  link.insertAdjacentHTML('afterbegin', LOGO_MARKUP[id]);

  link.onclick = (event) => {
    if (opensNewTab(event)) return;

    event.preventDefault();
    openTool(navigation.tool === id ? '' : id);
  };
});

toolChanged.subscribe((tool, previousTool) => {
  TOOL_IDS.forEach((id) => {
    toolLinks[id].setAttribute('aria-expanded', String(id === tool));
  });

  if (!tool && previousTool && isUsingKeyboard) {
    toolLinks[previousTool].focus({ preventScroll: true });
  }
});

addEventListener('keydown', () => (isUsingKeyboard = true), true);
addEventListener('pointerdown', () => (isUsingKeyboard = false), true);
