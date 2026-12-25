// Bo's eyes, ported from the app's eye states so every mood and transition is exact.
const GAP = 0.52;
const W = 0.34;
const H = 0.56;
const TAU = Math.PI * 2;
const N = 168;

const COLORS = {
  lagoon: ['#9ef7e6', '#189ec8'],
  mist: ['#d5dee6', '#6f8596'],
  amber: ['#ffe08f', '#f29422'],
  mint: ['#c2f7b4', '#2cb673'],
  stone: ['#ececec', '#8c8c8c'],
  violet: ['#dccbff', '#7c69e6'],
  sky: ['#c4e0ff', '#4682f5'],
  coral: ['#ffc6b4', '#ea5748'],
};

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ease = (v, a, b) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

const ellipse = (x, y, w, h) =>
  Array.from({ length: N }, (_, i) => {
    const a = (TAU * i) / N - Math.PI / 2;
    return [x + w * Math.cos(a), y + h * Math.sin(a)];
  });

const cubic = ([a, b, c, d], t) => {
  const r = 1 - t;
  return [0, 1].map(
    (k) => r ** 3 * a[k] + 3 * r * r * t * b[k] + 3 * r * t * t * c[k] + t ** 3 * d[k],
  );
};

// Every outline is resampled to N points clockwise from top-center so any mood morphs cleanly.
const even = (pts) => {
  let area = 0;
  let cx = 0;
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length];
    area += p[0] * q[1] - q[0] * p[1];
    cx += p[0] / pts.length;
  });
  if (area < 0) pts = [...pts].reverse();

  const len = [0];
  pts.forEach((p, i) => {
    const q = pts[(i + 1) % pts.length];
    len.push(len[i] + Math.hypot(q[0] - p[0], q[1] - p[1]));
  });
  const total = len[pts.length];
  const at = (s) => {
    s = ((s % total) + total) % total;
    let i = 0;
    while (len[i + 1] < s) i++;
    const t = (s - len[i]) / (len[i + 1] - len[i] || 1);
    const p = pts[i];
    const q = pts[(i + 1) % pts.length];
    return [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  };

  let best = 0;
  let score = 1e9;
  for (let i = 0; i < 90; i++) {
    const s = (total * i) / 90;
    const p = at(s);
    const v = p[1] + Math.abs(p[0] - cx) * 3;
    if (v < score) {
      score = v;
      best = s;
    }
  }
  return Array.from({ length: N }, (_, i) => at(best + (total * i) / N));
};

const LID = [
  [0.33, -0.24], [0.35, -0.2], [0.34, -0.15],
  [0.32, 0.18], [0.18, 0.42], [0, 0.42],
  [-0.18, 0.42], [-0.32, 0.18], [-0.34, -0.15],
  [-0.35, -0.2], [-0.33, -0.24], [-0.28, -0.24],
];

const lid = (x, tilt, open) => {
  let s = [0.28, -0.24];
  const p = [s];
  for (let i = 0; i < 12; i += 3) {
    const c = [s, LID[i], LID[i + 1], LID[i + 2]];
    for (let k = 1; k <= 16; k++) p.push(cubic(c, k / 16));
    s = LID[i + 2];
  }
  const cos = Math.cos(tilt);
  const sin = Math.sin(tilt);
  return even(
    p.map(([a, d]) => {
      const y = (d - 0.09) * open;
      return [x + a * cos - y * sin, a * sin + y * cos];
    }),
  );
};

const bar = (x) =>
  even(
    [1, -1].flatMap((s) =>
      Array.from({ length: 33 }, (_, i) => {
        const a = (Math.PI * i) / 32 - Math.PI / 2;
        return [x + s * (0.24 + 0.105 * Math.cos(a)), s * 0.105 * Math.sin(a)];
      }),
    ),
  );

const smile = (x) => {
  const arc = (g) =>
    Array.from({ length: 49 }, (_, i) => {
      const a = Math.PI + (Math.PI * i) / 48;
      return [x + (0.333 + g) * Math.cos(a), (0.357 + g) * Math.sin(a) + 0.1];
    });
  const cap = (s) =>
    Array.from({ length: 15 }, (_, i) => {
      const a = (Math.PI * (i + 1)) / 16;
      return [x + s * 0.333 + s * 0.105 * Math.cos(a), 0.105 * Math.sin(a) + 0.1];
    });
  return even([...arc(0.105), ...cap(1), ...arc(-0.105).reverse(), ...cap(-1).reverse()]);
};

const spring = (t, d, s) =>
  t < 0 ? 0 : 1 - Math.exp(-d * t) * (Math.cos(s * t) + (d / s) * Math.sin(s * t));
const pace = (t, d, s) =>
  t < 0 ? 0 : ((d * d + s * s) / s) * Math.exp(-d * t) * Math.sin(s * t);

const working = (t) => {
  let turns = 0;
  let speed = 0;
  for (let at = 0.15; at <= t; at += 1.5) {
    const e = t - at;
    const end = (Math.PI - Math.atan2(4.1, 1.8)) / 4.1;
    if (e < end) {
      turns += spring(e, 1.8, 4.1);
      speed += pace(e, 1.8, 4.1);
    } else {
      const v = pace(end, 1.8, 4.1) * Math.exp(-7 * (e - end));
      turns += 1 + (v / 14) * Math.sin(14 * (e - end));
      speed += v;
    }
  }
  const a = Math.PI * turns;
  const q = Math.min(1, Math.abs(speed) / 2.54);
  const d = GAP + 0.2 * q;
  const st = 1 + 0.4 * q;
  const sq = st ** -0.8;
  const ux = -Math.sin(a);
  const uy = Math.cos(a);
  return [-1, 1].map((s) =>
    ellipse(0, 0, 0.36, 0.36).map(([x, y]) => {
      const l = x * ux + y * uy;
      const m = -x * uy + y * ux;
      return [
        s * d * Math.cos(a) + l * st * ux - m * sq * uy,
        s * d * Math.sin(a) + l * st * uy + m * sq * ux,
      ];
    }),
  );
};

const keyed = (v, keys) => {
  const i = keys.findIndex((k) => v < k[0]);
  if (i < 0) return keys.at(-1)[1];
  if (!i) return keys[0][1];
  return keys[i - 1][1] + (keys[i][1] - keys[i - 1][1]) * ease(v, keys[i - 1][0], keys[i][0]);
};

const two = (f) => [-GAP, GAP].map(f);

// Bo's README logo: one turn around each other, two blinks, then a smile
export const HELLO = 3.7;
const hello = (t) => {
  const a = TAU * spring(t - 0.16, 4.9, 4.2);
  const q = Math.min(1, Math.abs(pace(t - 0.16, 4.9, 4.2)) / 2.2);
  const smiling = t > 2.5 && t < 3.56;
  const flat = Math.max(0, 1 - Math.abs(t - 1.62) / 0.1, 1 - Math.abs(t - 1.9) / 0.1, 1 - Math.abs(t - 2.5) / 0.1, 1 - Math.abs(t - 3.56) / 0.1);
  const open = 1 - 0.94 * flat;
  return two((x) => {
    if (smiling) return smile(x).map(([p, y]) => [p, y * open - 0.09]);
    return ellipse(x * (1 + 0.18 * q), 0, W * (1 - 0.12 * q), H * open * (1 + 0.12 * q)).map(([p, y]) => [p * Math.cos(a) - y * Math.sin(a), p * Math.sin(a) + y * Math.cos(a)]);
  });
};

export const moods = {
  rest: [
    'lagoon',
    (t, look) => {
      const b = t % 4.3;
      const shut = Math.max(
        0,
        1 - Math.abs(b - 3.9) / 0.09,
        (1 - Math.abs(b - 4.12) / 0.09) * (Math.floor(t / 4.3) % 2),
      );
      return two((x) => ellipse(x + look[0], look[1], W, H * (1 - 0.88 * shut)));
    },
  ],
  starting: [
    'mist',
    (t) => {
      const c = 0.5 - 0.5 * Math.cos((TAU * t) / 3.4);
      return two((x) => lid(x, 0, 1 - 0.6 * c));
    },
  ],
  hello: ['lagoon', hello],
  working: ['lagoon', working],
  asking: [
    'amber',
    (t) => {
      const a = keyed((t % 3.6) / 3.6, [
        [0.15, 0], [0.28, 0.24], [0.55, 0.24], [0.68, -0.24], [0.88, -0.24], [1, 0],
      ]);
      const c = Math.cos(a);
      const s = Math.sin(a);
      return two((x) => ellipse(x, 0, W, H).map(([p, q]) => [p * c - q * s, p * s + q * c]));
    },
  ],
  done: ['mint', () => two(smile)],
  stopped: ['stone', () => two(bar)],
  limit: [
    'violet',
    (t) => two((x) => lid(x, 0, keyed((t % 4) / 4, [[0.08, 1], [0.7, 0.22], [0.84, 0.22], [0.9, 1], [1, 1]]))),
  ],
  reconnecting: [
    'sky',
    (t) => {
      const v = t % 3.2;
      const s = clamp(2.2 * Math.cos((TAU * v) / 3.2), -1, 1);
      const sh = -0.2 * s * (1.5 - 0.5 * s * s);
      const b = Math.max(0, 1 - Math.abs(v - 0.8) / 0.09, 1 - Math.abs(v - 2.4) / 0.09);
      return [-0.46, 0.46].map((x) => ellipse(x + sh, 0, 0.3, H * Math.max(0.12, 1 - 0.88 * b)));
    },
  ],
  unavailable: [
    'coral',
    (t) => {
      const s = -0.06 * Math.sin(2 * TAU * clamp(((t % 3.4) - 2.4) / 0.8));
      return [[-GAP, -0.35], [GAP, 0.35]].map(([x, a]) => lid(x + s, a, 1));
    },
  ],
};

let uid = 0;

/**
 * Bind an SVG element to Bo's animated eye pair and expose mood transitions.
 */
export function eyes(svg, mood = 'rest', { mono = false } = {}) {
  const id = `bo${uid++}`;
  svg.setAttribute('viewBox', mono ? '-.86 -.56 1.72 1.12' : '-.95 -.62 1.9 1.24');
  svg.innerHTML = mono
    ? '<path fill="currentColor"/><path fill="currentColor"/>'
    : `<linearGradient id="${id}" x2="0" y2="1"><stop/><stop offset="1"/></linearGradient><path fill="url(#${id})"/><path fill="url(#${id})"/>`;

  const stops = mono ? [] : svg.querySelectorAll('stop');
  const paths = svg.querySelectorAll('path');
  stops.forEach((s) => {
    s.style.transition = 'stop-color .3s';
  });

  let since = 0;
  let from = null;
  let cur = null;

  const me = {
    svg,
    mood,
    look: [0, 0],
    set(m) {
      if (m === me.mood) return;
      me.mood = m;
      from = cur;
      since = 0;
    },
    still() {
      me.mood = 'rest';
      me.look = [0, 0];
      from = null;
      since = 0;
      me.frame(1);
      since = 0;
    },
    frame(now) {
      if (!since) {
        since = now;
        if (!mono) {
          stops.forEach((s, i) => {
            s.style.stopColor = COLORS[moods[me.mood][0]][i];
          });
        }
      }
      const t = (now - since) / 1000;
      const goal = moods[me.mood][1](t, me.look);
      const k = from ? ease(t, 0, 0.32) : 1;
      cur = goal.map((e, i) =>
        k < 1
          ? e.map((p, j) => [
              from[i][j][0] + (p[0] - from[i][j][0]) * k,
              from[i][j][1] + (p[1] - from[i][j][1]) * k,
            ])
          : e,
      );
      cur.forEach((e, i) => {
        paths[i].setAttribute('d', `M${e.map((p) => `${p[0].toFixed(4)} ${p[1].toFixed(4)}`).join('L')}Z`);
      });
    },
  };

  me.frame(1);
  since = 0;
  return me;
}
