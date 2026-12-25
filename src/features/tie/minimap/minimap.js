import { createElement, query, queryAll } from '../../../shared/dom.js';
import { clamp } from '../../../shared/numbers.js';
import { onRefresh } from '../../../shared/refresh.js';
import { editor, tieWindow } from '../window/window.js';

const MAP_WIDTH = 96;
const MAP_LINE_HEIGHT = 5.5;
const EDITOR_LINE_HEIGHT = 22;
const MAP_LINES_PER_EDITOR_LINE = EDITOR_LINE_HEIGHT / MAP_LINE_HEIGHT;
const TEXT_START = 3;
const CHARACTER_HEIGHT = 2.75;
const CHANGE_MARK_WIDTH = 2;
const TEXT_OPACITY = 0.75;

const VISIBLE_AREA_COLOR = '#264f78';
const CHANGED_LINE_COLOR = '#e2c08d';
const CHANGED_TEXT_COLOR = '#634620';

const canvas = createElement('canvas', 'tmap');
const context = canvas.getContext('2d');

canvas.setAttribute('aria-hidden', 'true');
editor.element.append(canvas);

function measureView() {
  const lineCount = editor.textarea.value.split('\n').length;
  const visibleRows = Math.floor(editor.element.clientHeight / EDITOR_LINE_HEIGHT);
  const scrolledRows = Math.floor(editor.element.scrollTop / EDITOR_LINE_HEIGHT);

  const firstVisible = Math.min(lineCount - 1, scrolledRows);
  const visibleCount = Math.min(lineCount - firstVisible, visibleRows);
  const mapCapacity = visibleRows * MAP_LINES_PER_EDITOR_LINE;

  const hiddenMapLines = Math.max(0, lineCount - mapCapacity);
  const scrollableLines = Math.max(1, lineCount - visibleCount);
  const firstMapLine = Math.min(
    hiddenMapLines,
    Math.floor((firstVisible * hiddenMapLines) / scrollableLines),
  );

  return { lineCount, firstVisible, visibleCount, mapCapacity, firstMapLine };
}

function resizeCanvas(lineCount) {
  const height = lineCount * MAP_LINE_HEIGHT;

  canvas.width = MAP_WIDTH * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  canvas.style.height = `${height}px`;
  context.scale(devicePixelRatio, devicePixelRatio);
}

function drawText(node, left, top) {
  [...node.textContent].forEach((character, index) => {
    if (character.trim()) context.fillRect(left + index, top + 1, 1, CHARACTER_HEIGHT);
  });

  return left + [...node.textContent].length;
}

function drawLine(line, top, isVisible, colorOf) {
  const isChanged = line.classList.contains('mod');
  const isHighlighted = isChanged && isVisible;

  if (isChanged) {
    context.fillStyle = CHANGED_LINE_COLOR;
    context.fillRect(0, top, isVisible ? MAP_WIDTH : CHANGE_MARK_WIDTH, MAP_LINE_HEIGHT);
  }

  context.globalAlpha = isHighlighted ? 1 : TEXT_OPACITY;

  let left = TEXT_START;
  query('.t', line).childNodes.forEach((node) => {
    context.fillStyle = isHighlighted ? CHANGED_TEXT_COLOR : colorOf(node);
    left = drawText(node, left, top);
  });

  context.globalAlpha = 1;
}

function createColorReader() {
  const colors = {};

  return (node) => {
    const element = node.nodeType === Node.TEXT_NODE ? node.parentNode : node;
    colors[element.className] ??= getComputedStyle(element).color;

    return colors[element.className];
  };
}

function drawMinimap() {
  if (!tieWindow.classList.contains('wide') || editor.element.hidden) return;

  const { lineCount, firstVisible, visibleCount, mapCapacity, firstMapLine } = measureView();
  const drawnCount = Math.min(mapCapacity, lineCount - firstMapLine);
  const colorOf = createColorReader();

  resizeCanvas(drawnCount);

  context.fillStyle = VISIBLE_AREA_COLOR;
  context.fillRect(
    0,
    (firstVisible - firstMapLine) * MAP_LINE_HEIGHT,
    MAP_WIDTH,
    visibleCount * MAP_LINE_HEIGHT,
  );

  queryAll('.ln:not(.no)', editor.element)
    .slice(firstMapLine, firstMapLine + drawnCount)
    .forEach((line, index) => {
      const lineIndex = index + firstMapLine;
      const isVisible = lineIndex >= firstVisible && lineIndex < firstVisible + visibleCount;

      drawLine(line, index * MAP_LINE_HEIGHT, isVisible, colorOf);
    });
}

function measureSlider() {
  const { firstVisible, visibleCount, firstMapLine } = measureView();

  return {
    top: (firstVisible - firstMapLine) * MAP_LINE_HEIGHT,
    height: visibleCount * MAP_LINE_HEIGHT,
  };
}

function scrollSliderTo(top) {
  const { lineCount, visibleCount, mapCapacity } = measureView();
  const travel = (Math.min(lineCount, mapCapacity) - visibleCount) * MAP_LINE_HEIGHT;
  if (travel <= 0) return;

  const progress = clamp(top / travel, 0, 1);
  editor.element.scrollTop = progress * (lineCount - visibleCount) * EDITOR_LINE_HEIGHT;
}

canvas.onpointerdown = (event) => {
  event.preventDefault();
  canvas.setPointerCapture(event.pointerId);

  const pointerTop = ({ clientY }) => clientY - canvas.getBoundingClientRect().top;
  const start = pointerTop(event);
  const slider = measureSlider();
  const isOutsideSlider = start < slider.top || start > slider.top + slider.height;

  if (isOutsideSlider) scrollSliderTo(start - slider.height / 2);

  const grabOffset = pointerTop(event) - measureSlider().top;

  canvas.onpointermove = (moveEvent) => scrollSliderTo(pointerTop(moveEvent) - grabOffset);
  canvas.onpointerup = canvas.onpointercancel = () => {
    canvas.onpointermove = null;
  };
};

editor.element.addEventListener('scroll', drawMinimap);
new ResizeObserver(drawMinimap).observe(editor.element);
onRefresh(drawMinimap);
