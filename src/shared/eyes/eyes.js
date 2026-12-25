import { html, queryAll } from '../dom.js';
import { interpolatePoint, smoothStep } from './geometry.js';
import { MOODS } from './moods.js';

const MOOD_CHANGE_IN_SECONDS = 0.32;
const VIEW_BOX = '-.95 -.62 1.9 1.24';
const MONOCHROME_VIEW_BOX = '-.86 -.56 1.72 1.12';

let gradientCount = 0;

function renderColorfulEyes() {
  const id = `bo${gradientCount++}`;

  return html`
    <linearGradient id="${id}" x2="0" y2="1"><stop/><stop offset="1"/></linearGradient>
    <path fill="url(#${id})"/>
    <path fill="url(#${id})"/>
  `;
}

const renderMonochromeEyes = () => '<path fill="currentColor"/><path fill="currentColor"/>';

const toPathData = (outline) =>
  `M${outline.map(([x, y]) => `${x.toFixed(4)} ${y.toFixed(4)}`).join('L')}Z`;

const blendOutlines = (from, to, progress) =>
  to.map((outline, eye) =>
    outline.map((point, index) => interpolatePoint(from[eye][index], point, progress)),
  );

export function createEyes(svg, { mood = 'rest', isMonochrome = false } = {}) {
  svg.setAttribute('viewBox', isMonochrome ? MONOCHROME_VIEW_BOX : VIEW_BOX);
  svg.innerHTML = isMonochrome ? renderMonochromeEyes() : renderColorfulEyes();

  const paths = queryAll('path', svg);
  const colorStops = queryAll('stop', svg);

  let moodStartedAt = null;
  let previousOutlines = null;
  let outlines = null;

  colorStops.forEach((stop) => {
    stop.style.transition = 'stop-color .3s';
  });

  const paintColors = () =>
    colorStops.forEach((stop, index) => {
      stop.style.stopColor = MOODS[eyes.mood].colors[index];
    });

  const eyes = {
    svg,
    mood,
    look: [0, 0],

    setMood(nextMood) {
      if (nextMood === eyes.mood) return;

      eyes.mood = nextMood;
      previousOutlines = outlines;
      moodStartedAt = null;
    },

    rest() {
      eyes.mood = 'rest';
      eyes.look = [0, 0];
      previousOutlines = null;
      eyes.drawFirstFrame();
    },

    drawFirstFrame() {
      moodStartedAt = null;
      eyes.draw(0);
      moodStartedAt = null;
    },

    draw(now) {
      if (moodStartedAt === null) {
        moodStartedAt = now;
        paintColors();
      }

      const seconds = (now - moodStartedAt) / 1000;
      const target = MOODS[eyes.mood].draw(seconds, eyes.look);
      const progress = previousOutlines ? smoothStep(seconds, 0, MOOD_CHANGE_IN_SECONDS) : 1;

      outlines = progress < 1 ? blendOutlines(previousOutlines, target, progress) : target;
      paths.forEach((path, index) => path.setAttribute('d', toPathData(outlines[index])));
    },
  };

  eyes.drawFirstFrame();

  return eyes;
}
