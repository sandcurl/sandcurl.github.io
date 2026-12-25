import { prefersReducedMotion } from '../environment.js';
import { createEyes } from './eyes.js';

const LOOK_SPEED = 0.14;
const HORIZONTAL_REACH = 0.34;
const VERTICAL_REACH = 0.26;

const always = () => true;

const animatedFaces = new Set();

export function createFace(svg, { isAnimated = always, followsPointer = always, ...options } = {}) {
  const face = {
    eyes: createEyes(svg, options),
    isAnimated,
    followsPointer,
    lookTarget: null,
    drawnMood: null,
  };

  animatedFaces.add(face);

  return face;
}

export function resumeFace(face) {
  if (face?.eyes.svg.isConnected) animatedFaces.add(face);
}

function lookAt(face, event) {
  const box = face.eyes.svg.getBoundingClientRect();
  if (!box.width || !face.followsPointer()) return;

  const horizontal = (event.clientX - box.x - box.width / 2) / innerWidth;
  const vertical = (event.clientY - box.y - box.height / 2) / innerHeight;

  face.lookTarget = [horizontal * HORIZONTAL_REACH, vertical * VERTICAL_REACH];
}

function moveTowardsLookTarget({ eyes, lookTarget }) {
  if (!lookTarget) return;

  eyes.look = eyes.look.map(
    (position, axis) => position + (lookTarget[axis] - position) * LOOK_SPEED,
  );
}

function shouldDraw({ eyes, drawnMood }) {
  if (prefersReducedMotion) return drawnMood !== eyes.mood;

  return eyes.svg.getClientRects().length > 0;
}

function animateFrame(now) {
  animatedFaces.forEach((face) => {
    if (!face.eyes.svg.isConnected) {
      animatedFaces.delete(face);
      return;
    }

    if (!face.isAnimated()) return;

    moveTowardsLookTarget(face);
    if (!shouldDraw(face)) return;

    face.eyes.draw(now);
    face.drawnMood = face.eyes.mood;
  });

  requestAnimationFrame(animateFrame);
}

addEventListener('pointermove', (event) => {
  animatedFaces.forEach((face) => lookAt(face, event));
});

requestAnimationFrame(animateFrame);
