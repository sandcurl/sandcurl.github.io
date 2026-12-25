import { query } from './dom.js';

const FADE_WIDTH = 32;

const observedStrips = new WeakSet();

function paintFade(strip) {
  const hiddenOnRight = strip.scrollWidth - strip.clientWidth - strip.scrollLeft;

  strip.style.setProperty('--l', `${strip.scrollLeft > 1 ? FADE_WIDTH : 0}px`);
  strip.style.setProperty('--r', `${hiddenOnRight > 1 ? FADE_WIDTH : 0}px`);
}

function scrollToSelectedTab(strip) {
  const tab = query('.sel', strip);
  if (!tab) return;

  const left = tab.offsetLeft - strip.offsetLeft;
  const right = left + tab.offsetWidth;
  const freeSpace = (strip.clientWidth - tab.offsetWidth) / 2;
  const padding = Math.max(0, Math.min(FADE_WIDTH, freeSpace));

  const furthestLeft = right + padding - strip.clientWidth;
  const furthestRight = left - padding;

  strip.scrollLeft = Math.min(Math.max(strip.scrollLeft, furthestLeft), furthestRight);
}

export function updateTabStrip(strip) {
  const update = () => {
    scrollToSelectedTab(strip);
    paintFade(strip);
  };

  strip.onscroll = () => paintFade(strip);
  strip.onwheel = (event) => {
    strip.scrollLeft += event.deltaY;
  };

  if (!observedStrips.has(strip)) {
    observedStrips.add(strip);
    new ResizeObserver(update).observe(strip);
  }

  update();
}
