import { bar, ellipse, FULL_TURN, rotatePoint, smile, smoothStep } from './geometry.js';

const EYE_DISTANCE = 0.52;
const EYE_WIDTH = 0.34;
const EYE_HEIGHT = 0.56;

const COLORS = {
  lagoon: ['#9ef7e6', '#189ec8'],
  amber: ['#ffe08f', '#f29422'],
  mint: ['#c2f7b4', '#2cb673'],
  stone: ['#ececec', '#8c8c8c'],
};

const HELLO_DURATION_IN_SECONDS = 3.7;
export const HELLO_DURATION = HELLO_DURATION_IN_SECONDS * 1000;

const bothEyes = (drawEye) => [-EYE_DISTANCE, EYE_DISTANCE].map(drawEye);

const pulse = (time, peak, halfWidth) => 1 - Math.abs(time - peak) / halfWidth;

const springPosition = (time, damping, frequency) =>
  time < 0
    ? 0
    : 1 -
      Math.exp(-damping * time) *
        (Math.cos(frequency * time) + (damping / frequency) * Math.sin(frequency * time));

const springSpeed = (time, damping, frequency) =>
  time < 0
    ? 0
    : ((damping * damping + frequency * frequency) / frequency) *
      Math.exp(-damping * time) *
      Math.sin(frequency * time);

function interpolateKeyframes(value, keyframes) {
  const nextIndex = keyframes.findIndex(([position]) => value < position);
  if (nextIndex < 0) return keyframes.at(-1)[1];
  if (nextIndex === 0) return keyframes[0][1];

  const [start, from] = keyframes[nextIndex - 1];
  const [end, to] = keyframes[nextIndex];

  return from + (to - from) * smoothStep(value, start, end);
}

function drawRest(time, look) {
  const blinkCycle = 4.3;
  const cycleTime = time % blinkCycle;
  const isDoubleBlink = Math.floor(time / blinkCycle) % 2;

  const closed = Math.max(
    0,
    pulse(cycleTime, 3.9, 0.09),
    pulse(cycleTime, 4.12, 0.09) * isDoubleBlink,
  );

  return bothEyes((x) =>
    ellipse(x + look[0], look[1], EYE_WIDTH, EYE_HEIGHT * (1 - 0.88 * closed)),
  );
}

function drawHello(time) {
  const spinTime = time - 0.16;
  const angle = FULL_TURN * springPosition(spinTime, 4.9, 4.2);
  const speed = Math.min(1, Math.abs(springSpeed(spinTime, 4.9, 4.2)) / 2.2);

  const blinks = [1.62, 1.9, 2.5, 3.56].map((peak) => pulse(time, peak, 0.1));
  const openness = 1 - 0.94 * Math.max(0, ...blinks);
  const isSmiling = time > 2.5 && time < 3.56;

  return bothEyes((x) => {
    if (isSmiling) return smile(x).map(([pointX, y]) => [pointX, y * openness - 0.09]);

    const eye = ellipse(
      x * (1 + 0.18 * speed),
      0,
      EYE_WIDTH * (1 - 0.12 * speed),
      EYE_HEIGHT * openness * (1 + 0.12 * speed),
    );

    return eye.map((point) => rotatePoint(point, angle));
  });
}

function workingSpin(time) {
  const turnInterval = 1.5;
  const damping = 1.8;
  const frequency = 4.1;
  const settleTime = (Math.PI - Math.atan2(frequency, damping)) / frequency;

  let turns = 0;
  let speed = 0;

  for (let start = 0.15; start <= time; start += turnInterval) {
    const elapsed = time - start;

    if (elapsed < settleTime) {
      turns += springPosition(elapsed, damping, frequency);
      speed += springSpeed(elapsed, damping, frequency);
    } else {
      const wobbleTime = elapsed - settleTime;
      const wobble = springSpeed(settleTime, damping, frequency) * Math.exp(-7 * wobbleTime);

      turns += 1 + (wobble / 14) * Math.sin(14 * wobbleTime);
      speed += wobble;
    }
  }

  return { angle: Math.PI * turns, speed: Math.min(1, Math.abs(speed) / 2.54) };
}

function drawWorking(time) {
  const { angle, speed } = workingSpin(time);
  const distance = EYE_DISTANCE + 0.2 * speed;
  const stretch = 1 + 0.4 * speed;
  const squash = stretch ** -0.8;
  const directionX = -Math.sin(angle);
  const directionY = Math.cos(angle);

  return [-1, 1].map((side) =>
    ellipse(0, 0, 0.36, 0.36).map(([x, y]) => {
      const along = (x * directionX + y * directionY) * stretch;
      const across = (y * directionX - x * directionY) * squash;

      return [
        side * distance * Math.cos(angle) + along * directionX - across * directionY,
        side * distance * Math.sin(angle) + along * directionY + across * directionX,
      ];
    }),
  );
}

function drawAsking(time) {
  const duration = 3.6;
  const tilt = interpolateKeyframes((time % duration) / duration, [
    [0.15, 0],
    [0.28, 0.24],
    [0.55, 0.24],
    [0.68, -0.24],
    [0.88, -0.24],
    [1, 0],
  ]);

  return bothEyes((x) =>
    ellipse(x, 0, EYE_WIDTH, EYE_HEIGHT).map((point) => rotatePoint(point, tilt)),
  );
}

export const MOODS = {
  rest: { colors: COLORS.lagoon, draw: drawRest },
  hello: { colors: COLORS.lagoon, draw: drawHello },
  working: { colors: COLORS.lagoon, draw: drawWorking },
  asking: { colors: COLORS.amber, draw: drawAsking },
  done: { colors: COLORS.mint, draw: () => bothEyes(smile) },
  stopped: { colors: COLORS.stone, draw: () => bothEyes(bar) },
};
