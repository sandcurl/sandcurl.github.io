import {
  BACKDROP,
  EARS,
  FACE_TRIANGLES,
  HEAD,
  HOOD,
  renderer,
  SKIN,
} from './goblin-model.js';

export const WIDTH = 80;
export const HEIGHT = 46;

const SCALE = 11;
const HOOD_TOP = 2.2;
const HEADROOM = 2;
const CENTER = HOOD_TOP * SCALE + HEADROOM - HEIGHT / 2;
const ENTRANCE = 0.9;

// HEAD holds the face, the lower tusks, the upper fangs and the pupils, in that order
const TUSKS_START = FACE_TRIANGLES.length * 2;
const FANGS_START = TUSKS_START + 48;
const PUPILS_START = FANGS_START + 24;

const EYES_SHUT = {
  ...SKIN,
  y: { ...SKIN.b, glow: false },
  pupil: { ...SKIN.b, glow: false },
};
const EYES_OPEN = { ...SKIN, pupil: SKIN.k };

const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const easeOut = (progress) => 1 - (1 - clamp(progress)) ** 3;
const overshoot = (progress) => 1 + 2.7 * (clamp(progress) - 1) ** 3 + 1.7 * (clamp(progress) - 1) ** 2;
const between = (min, max) => min + Math.random() * (max - min);

const move = (triangle, place, material = triangle.m) => ({
  ...triangle,
  m: material,
  rest: triangle.p,
  p: triangle.p.map(place),
  o: place(triangle.o),
});

function turnBy(yaw, pitch) {
  const [cosY, sinY, cosX, sinX] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];

  return ([x, y, z]) => {
    const [turnedX, turnedZ] = [x * cosY + z * sinY, -x * sinY + z * cosY];
    return [turnedX, y * cosX - turnedZ * sinX, y * sinX + turnedZ * cosX];
  };
}

function jawWeight([, y, z]) {
  if (y > -0.5 || z < 0.3) return 0;
  return y > -0.6 || z < 0.4 ? 0.5 : 1;
}

function openJaw(angle, weight) {
  const [cos, sin] = [Math.cos(angle * weight), Math.sin(angle * weight)];
  const [hingeY, hingeZ] = [-0.35, 0.1];

  return ([x, y, z]) => [
    x,
    hingeY + (y - hingeY) * cos - (z - hingeZ) * sin,
    hingeZ + (y - hingeY) * sin + (z - hingeZ) * cos,
  ];
}

function poseHead({ yaw, pitch, jaw, gazeX, gazeY }) {
  const turn = turnBy(yaw * 0.55, pitch * 0.6);
  const angle = jaw * 0.42;

  return HEAD.map((triangle, index) => {
    if (index >= PUPILS_START)
      return move(triangle, ([x, y, z]) => turn([x + gazeX * 0.09, y + gazeY * 0.05, z]), 'pupil');
    if (index >= FANGS_START) return move(triangle, turn);
    if (index >= TUSKS_START) return move(triangle, (point) => turn(openJaw(angle, 1)(point)));

    return move(triangle, (point) => turn(openJaw(angle, jawWeight(point))(point)));
  });
}

function poseEars({ ears, yaw }) {
  const turn = turnBy(yaw * 0.2, 0);

  return EARS.map((triangle) =>
    move(triangle, ([x, y, z]) => turn([x, y + Math.max(0, Math.abs(x) - 1.24) * ears, z])),
  );
}

export function createPainter() {
  const canvas = renderer(WIDTH, HEIGHT, BACKDROP);

  return function paint(pose) {
    const material = pose.blinks ? EYES_SHUT : EYES_OPEN;
    const place = {
      ry: pose.yaw * 0.45 + pose.spin,
      rx: 0.06 + pose.pitch * 0.4,
      s: SCALE * pose.size,
      y: CENTER + pose.y,
    };

    canvas.clear();
    canvas.draw([...HOOD, ...poseEars(pose), ...poseHead(pose)], material, place);

    return canvas.flush(true);
  };
}

const GESTURES = {
  no: { duration: 0.9, apply: (pose, p) => (pose.yaw += 0.75 * Math.sin(p * Math.PI * 5) * (1 - p)) },
  yes: {
    duration: 0.8,
    apply(pose, p) {
      pose.pitch += 0.45 * Math.sin(p * Math.PI * 4) * (1 - p);
      pose.y -= 7 * Math.abs(Math.sin(p * Math.PI * 2)) * (1 - p);
    },
  },
  laugh: {
    duration: 1.3,
    apply(pose, p) {
      const strength = Math.sin(p * Math.PI);
      pose.pitch -= 0.5 * strength;
      pose.jaw = Math.max(pose.jaw, strength * (0.7 + 0.3 * Math.sin(p * 50)));
      pose.y -= 3 * strength * Math.abs(Math.sin(p * 25));
    },
  },
};

export function createActor() {
  let time = 0;
  let enteredAt = -ENTRANCE;
  let gesture = null;
  let gestureAt = 0;
  let lookedAt = -10;
  let target = { x: -0.4, y: 0 };
  let nextGlance = 1;
  let nextBlink = 1.5;
  let nextTwitch = 2.5;
  const eased = { yaw: 0, pitch: 0, gazeX: 0, gazeY: 0, size: 1 };

  function ease(name, value, speed, seconds) {
    eased[name] += (value - eased[name]) * (1 - Math.exp(-speed * seconds));
  }

  function glanceAround() {
    if (time - lookedAt < 2.5 || time < nextGlance) return;

    target = { x: between(-1, 0.5), y: between(-0.5, 0.6) };
    nextGlance = time + between(0.9, 2.8);
  }

  function enter(pose) {
    const seconds = time - enteredAt;
    if (seconds >= ENTRANCE) return;

    pose.y += (1 - overshoot(seconds / 0.7)) * HEIGHT;
    pose.spin = (1 - easeOut(seconds / ENTRANCE)) * -Math.PI * 2;
  }

  return {
    isTalking: false,

    /** x and y run from -1 to 1, from the goblin's own point of view on screen. */
    look(x, y) {
      target = { x: clamp(x, -1, 1), y: clamp(y, -1, 1) };
      lookedAt = time;
    },

    gesture(name) {
      gesture = GESTURES[name];
      gestureAt = time;
    },

    enter() {
      enteredAt = time;
    },

    step(seconds) {
      time += seconds;
      glanceAround();

      ease('gazeX', target.x, 22, seconds);
      ease('gazeY', target.y, 22, seconds);
      ease('yaw', target.x * 0.75, 7, seconds);
      ease('pitch', -target.y * 0.35, 7, seconds);
      ease('size', this.isTalking ? 1.07 : 1, 8, seconds);

      if (time > nextBlink + 0.13) nextBlink = time + between(1.4, 4.5);
      if (time > nextTwitch + 0.45) nextTwitch = time + between(2, 6);

      const twitch = time > nextTwitch ? Math.sin((time - nextTwitch) * 42) * 0.35 : 0;
      const talk = this.isTalking ? Math.abs(Math.sin(time * 15) * Math.sin(time * 6.3 + 1)) : 0;

      const pose = {
        ...eased,
        jaw: talk && 0.15 + 0.85 * talk,
        pitch: eased.pitch + talk * 0.1,
        blinks: time > nextBlink,
        ears: twitch + 0.12 * Math.sin(time * 1.9),
        y: 1.2 * Math.sin(time * 2.4),
        spin: 0,
      };

      const progress = gesture && (time - gestureAt) / gesture.duration;
      if (gesture && progress < 1) gesture.apply(pose, progress);
      enter(pose);

      return pose;
    },
  };
}

export const RESTING_POSE = {
  yaw: -0.3,
  pitch: 0,
  gazeX: -0.6,
  gazeY: 0,
  size: 1,
  jaw: 0,
  blinks: false,
  ears: 0,
  y: 0,
  spin: 0,
};
