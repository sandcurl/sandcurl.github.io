import { clamp } from '../numbers.js';

export const FULL_TURN = Math.PI * 2;

const POINTS_PER_OUTLINE = 168;
const START_CANDIDATES = 90;

const BAR_THICKNESS = 0.105;

export function smoothStep(value, start, end) {
  const progress = clamp((value - start) / (end - start), 0, 1);

  return progress * progress * (3 - 2 * progress);
}

export const interpolatePoint = (from, to, progress) => [
  from[0] + (to[0] - from[0]) * progress,
  from[1] + (to[1] - from[1]) * progress,
];

export function rotatePoint([x, y], angle) {
  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);

  return [x * cosine - y * sine, x * sine + y * cosine];
}

export const ellipse = (centerX, centerY, radiusX, radiusY) =>
  Array.from({ length: POINTS_PER_OUTLINE }, (_, index) => {
    const angle = (FULL_TURN * index) / POINTS_PER_OUTLINE - Math.PI / 2;

    return [centerX + radiusX * Math.cos(angle), centerY + radiusY * Math.sin(angle)];
  });

const nextPoint = (points, index) => points[(index + 1) % points.length];

const signedArea = (points) =>
  points.reduce((area, point, index) => {
    const next = nextPoint(points, index);

    return area + point[0] * next[1] - next[0] * point[1];
  }, 0);

function distancesAlong(points) {
  const distances = [0];

  points.forEach((point, index) => {
    const next = nextPoint(points, index);

    distances.push(distances[index] + Math.hypot(next[0] - point[0], next[1] - point[1]));
  });

  return distances;
}

function resampleOutline(outline) {
  const points = signedArea(outline) < 0 ? [...outline].reverse() : outline;
  const centerX = points.reduce((sum, point) => sum + point[0] / points.length, 0);
  const distances = distancesAlong(points);
  const perimeter = distances.at(-1);

  const pointAt = (distance) => {
    const wrapped = distance % perimeter;
    let index = 0;
    while (distances[index + 1] < wrapped) index++;

    const segmentLength = distances[index + 1] - distances[index] || 1;
    const progress = (wrapped - distances[index]) / segmentLength;

    return interpolatePoint(points[index], nextPoint(points, index), progress);
  };

  const distanceFromTopCenter = (distance) => {
    const [x, y] = pointAt(distance);

    return y + Math.abs(x - centerX) * 3;
  };

  const candidates = Array.from({ length: START_CANDIDATES }, (_, index) => {
    const distance = (perimeter * index) / START_CANDIDATES;

    return { distance, score: distanceFromTopCenter(distance) };
  });

  const start = candidates.reduce((best, candidate) =>
    candidate.score < best.score ? candidate : best,
  ).distance;

  return Array.from({ length: POINTS_PER_OUTLINE }, (_, index) =>
    pointAt(start + (perimeter * index) / POINTS_PER_OUTLINE),
  );
}

export function bar(centerX) {
  const roundedEnd = (side) =>
    Array.from({ length: 33 }, (_, index) => {
      const angle = (Math.PI * index) / 32 - Math.PI / 2;

      return [
        centerX + side * (0.24 + BAR_THICKNESS * Math.cos(angle)),
        side * BAR_THICKNESS * Math.sin(angle),
      ];
    });

  return resampleOutline([...roundedEnd(1), ...roundedEnd(-1)]);
}

export function smile(centerX) {
  const arc = (offset) =>
    Array.from({ length: 49 }, (_, index) => {
      const angle = Math.PI + (Math.PI * index) / 48;

      return [
        centerX + (0.333 + offset) * Math.cos(angle),
        (0.357 + offset) * Math.sin(angle) + 0.1,
      ];
    });

  const roundedEnd = (side) =>
    Array.from({ length: 15 }, (_, index) => {
      const angle = (Math.PI * (index + 1)) / 16;

      return [
        centerX + side * 0.333 + side * BAR_THICKNESS * Math.cos(angle),
        BAR_THICKNESS * Math.sin(angle) + 0.1,
      ];
    });

  return resampleOutline([
    ...arc(BAR_THICKNESS),
    ...roundedEnd(1),
    ...arc(-BAR_THICKNESS).reverse(),
    ...roundedEnd(-1).reverse(),
  ]);
}
