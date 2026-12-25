import { eyes, HELLO } from './eyes.js';

const $ = (q, r = document) => r.querySelector(q);
const $$ = (q, r = document) => [...r.querySelectorAll(q)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const phone = matchMedia('(max-width: 1000px)');
const touch = !matchMedia('(hover:hover)').matches;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const q = JSON.stringify;

const el = (tag, cls, html) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html !== undefined) e.innerHTML = html;
  return e;
};

const esc = (s) =>
  s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const ic = (d, v = 16) =>
  `<svg class="ic" viewBox="0 0 ${v} ${v}" aria-hidden="true"><path d="${d}"/></svg>`;

const I = {
  ts: '<svg class="fi ts" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path opacity=".2" d="M8 1C2.24 1 1 2.24 1 8s1.24 7 7 7 7-1.24 7-7-1.24-7-7-7"/><path d="M8.1 9.64h.95c.04.62.28.76 1.28.76s1.2-.14 1.2-.85c0-.66-.2-.85-1.2-1.07-1.79-.38-2.18-.7-2.18-1.86C8.15 5.3 8.54 5 10.31 5c1.67 0 2.04.26 2.07 1.42h-.95c-.02-.43-.23-.53-1.1-.53-1 0-1.22.14-1.22.74 0 .52.22.7 1.24.92 1.76.38 2.15.73 2.15 2 0 1.44-.4 1.75-2.24 1.75-1.8 0-2.18-.3-2.15-1.66m-3 1.57V5.99H3.5v-.9h4.21v.9H6.1v5.22z"/></svg>',
  md: '<svg class="fi md" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M1 12V4h2l2 2.5L7 4h2v8H7V7.5l-2 2-2-2V12zm9-3 3 3.5L16 9h-2V4h-2v5z"/></svg>',
  open: '<svg class="fi" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M14.26 6a1.5 1.5 0 0 1 1.43 1.93l-1.39 4.65A2 2 0 0 1 12.38 14H2.46a2 2 0 0 1-1.93-2.52L1.72 7.1A1.5 1.5 0 0 1 3.17 6z"/><path opacity=".5" d="M4.59 2a2 2 0 0 1 1.02.28l1.8 1.08a1 1 0 0 0 .5.14H12A2 2 0 0 1 13.94 5H3.17A2.5 2.5 0 0 0 .75 6.85L0 9.62V4a2 2 0 0 1 2-2z"/></svg>',
  down: ic('M4 6l4 4 4-4'),
  right: ic('M6 4l4 4-4 4'),
  x: ic('M4.5 4.5l7 7M11.500 4.500l-7 7'),
  cmd: ic('M6.4 6.4V4.800A1.600 1.600 0 1 0 4.800 6.400H11.200A1.600 1.600 0 1 0 9.600 4.800V11.200A1.600 1.600 0 1 0 11.200 9.600H4.800A1.600 1.600 0 1 0 6.400 11.200Z'),
  branch: ic('M4 5.500v5M4 5.500a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400zM4 13.900a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400zM12 5.500a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400zM12 5.500v1a2 2 0 0 1-2 2H4'),
  side: ic('M2 3h12v10H2zM6 3v10'),
  split: ic('M2 3h12v10H2zM8 3v10'),
  max: ic('M9 3h4v4M7 13H3V9M13 3L9 7M3 13l4-4'),
  prompt: ic('M3 4l4 4-4 4M8.500 12.500H13'),
  code: ic('M5.500 4.500L2 8l3.500 3.500M10.500 4.500L14 8l-3.500 3.500M9 3.500l-2 9'),
  both: ic('M2 3h12v10H2zM8 3v10M4 6h2M4 8.500h2M10 6h2M10 8.500h2'),
  chat: ic('M2.500 3h11v8H9l-2.500 2.300V11h-4z'),
  folder: ic('M2 3.500h4.500L8 5h6v8H2z'),
  find: ic('M7 11.500a4.500 4.500 0 1 0 0-9 4.500 4.500 0 0 0 0 9zM10.500 10.500L14 14'),
  term: ic('M2 3h12v10H2zM4.500 6l2 2-2 2M8.500 10H11'),
  cube: ic('M8 1.800l5.500 3v6.400L8 14.200l-5.500-3V4.800zM2.500 4.800L8 8l5.500-3.200M8 8v6.200'),
  gear: ic('M8 1.800l5.400 3.100v6.200L8 14.200l-5.400-3.100V4.900zM8 10.200a2.200 2.200 0 1 0 0-4.400 2.200 2.200 0 0 0 0 4.400z'),
  plus: ic('M8 3v10M3 8h10'),
  tune: ic('M2 5h7M12.500 5H14M2 11h1.500M7 11h7M10.700 6.700a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400zM5.200 12.700a1.700 1.700 0 1 0 0-3.400 1.700 1.700 0 0 0 0 3.400z'),
  back: ic('M13 8H3M7 4L3 8l4 4'),
  fwd: ic('M3 8h10M9 4l4 4-4 4'),
  enter: ic('M13.500 4v4.500H3M6 5.500l-3 3 3 3'),
  undo: ic('M6 3L3 6l3 3M3 6h6.500a3.500 3.500 0 0 1 0 7H7'),
  check: ic('M3 8.500l3.200 3.200L13 4.500'),
  diff: ic('M8 3v6M5 6h6M5 12h6'),
  eye: ic('M1.500 8S4 3.500 8 3.500 14.500 8 14.500 8 12 12.500 8 12.500 1.500 8 1.500 8zM8 9.800a1.800 1.800 0 1 0 0-3.600 1.800 1.800 0 0 0 0 3.600z'),
  fold: ic('M5 2.500l3 3 3-3M5 13.500l3-3 3 3'),
  unfold: ic('M5 5.500l3-3 3 3M5 10.500l3 3 3-3'),
  dots: ic('M3.500 8h.01M8 8h.01M12.500 8h.01'),
  file: ic('M4 2h5l3 3v9H4zM9 2v3h3'),
  addDir: ic('M2 3.500h4.500L8 5h6v8H2zM8 7.200v4M6 9.200h4'),
  pencil: ic('M3 13l.7-3L11 2.700 13.300 5 6 12.300z'),
  trash: ic('M3 4.500h10M6.500 4.500V3h3v1.500M4.500 4.500l.5 9h6l.5-9'),
  spark: ic('M8 2l1.500 4.500L14 8l-4.500 1.500L8 14l-1.500-4.500L2 8l4.500-1.500z'),
  slash: ic('M10 3L6 13'),
  up: ic('M8 13V3M4 7l4-4 4 4'),
  openFile: ic('M7 3H3v10h10V9M9.500 2.500h4v4M13.500 2.500L7.500 8.500'),
  less: ic('M3 8h10'),
};

const LIGHTS = '<div class="lights"><button class="shut" aria-label="Close"></button><button class="min" aria-label="Minimise"></button><button class="zoom-win" aria-label="Expand"></button></div>';

// ---- Live page state shared by all three tools
const SAY = {
  tie: 'tie is a mouse-driven code editor for your terminal.',
  polypary: 'Polypary draws your code as a graph, in the order it runs.',
  bo: 'Bo is an editor when you want one, and an agent when you don’t.',
};

const FIRST = {
  title: 'Open source developer tools',
  size: 22,
  background: '#ffffff',
  text: '#111111',
  order: ['tie', 'polypary', 'bo'],
};

const KEYS = Object.keys(FIRST);
const LONG = 60;
let page = structuredClone(FIRST);
let tool = '';

// Small screens get each tool's film instead of its window
const FILM = {
  tie: [new URL('../media/tie.mp4', import.meta.url), new URL('../media/tie.jpg', import.meta.url)],
  polypary: [new URL('../media/polypary.mp4', import.meta.url), new URL('../media/polypary.jpg', import.meta.url)],
  bo: [new URL('../media/bo.mp4', import.meta.url), new URL('../media/bo.jpg', import.meta.url)],
};
const film = (id) => {
  $('.film')?.remove();
  if (!id) return;
  const v = el('video', 'film');
  Object.assign(v, { src: FILM[id][0], poster: FILM[id][1], muted: true, loop: true, playsInline: true, controls: true, autoplay: !calm });
  v.setAttribute('aria-label', `Film of ${$('span', row[id]).textContent}`);
  $('a', row[id]).after(v);
  row[id].scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' });
};

const h1 = $('h1');
const rows = $('.rows');
const root = document.documentElement.style;
const row = {};

// Tight viewBoxes: the CSS centres every logo on the mark's vertical line
const LOGO = {
  tie: '<svg viewBox="1.5 2 120 84" aria-hidden="true"><path class="l" d="M11.5 9.500H27.500V25.500H39.500V37.500H27.500V64Q27.500 69.500 33 69.500H39.500V82.500H31Q11.500 82.500 11.500 65V37.500H1.500V25.500H11.500Z"/><path class="l" d="M43.500 25.500H59.500V82.500H43.500ZM42.800 9.700a8.700 8.700 0 1 0 17.400 0a8.700 8.700 0 1 0-17.400 0z"/><path class="l" fill-rule="evenodd" d="M121.500 57.500H80.500C81 66.500 86.300 71.500 94 71.500Q102.600 71.500 105.500 64.500H120.600C117.800 76.400 107.700 83.500 93.500 83.500C76 83.500 65.300 71.500 65.300 53.800C65.300 36.300 76.700 24 93.400 24C111 24 121.500 36 121.500 53.700ZM80.500 47.500H106.200C105.500 40.200 101 36 93.400 36C86.500 36 81.800 40.500 80.500 47.500Z"/><path class="caret" d="M135 2h7v84h-7z"/></svg>',
  polypary: '<svg class="poly" viewBox="0 0 96 96" aria-hidden="true"><path class="w" d="M48 36V48M4 62V48H92V62"/><g class="b0"><path d="M24 0h48v48H24z"/></g><g class="b1"><path d="M0 96V48a48 48 0 0 1 48 48z"/></g><g class="b2"><path d="M96 96V48a48 48 0 0 0-48 48z"/></g></svg>',
  bo: '<svg aria-hidden="true"></svg>',
};

for (const id of FIRST.order) {
  const li = $(`li[data-id="${id}"]`, rows);
  const a = $('a', li);
  a.insertAdjacentHTML('afterbegin', LOGO[id]);
  row[id] = li;
  a.onpointerenter = (e) => e.pointerType === 'mouse' && !playing && wake(id);
  a.onclick = (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(tool === id ? '' : id);
  };
}

// Tab strips scroll sideways. An edge fades only while more tabs are hidden behind it.
const FADE = 32;
const strip = (e) => {
  const paint = () => {
    e.style.setProperty('--l', `${e.scrollLeft > 1 ? FADE : 0}px`);
    e.style.setProperty('--r', `${e.scrollWidth - e.clientWidth - e.scrollLeft > 1 ? FADE : 0}px`);
  };
  const show = () => {
    const s = $('.sel', e);
    if (s) {
      const x = s.offsetLeft - e.offsetLeft;
      const pad = Math.max(0, Math.min(FADE, (e.clientWidth - s.offsetWidth) / 2));
      e.scrollLeft = Math.min(Math.max(e.scrollLeft, x + s.offsetWidth + pad - e.clientWidth), x - pad);
    }
    paint();
  };
  e.onscroll = paint;
  e.onwheel = (w) => {
    e.scrollLeft += w.deltaY;
  };
  if (!e.watched) new ResizeObserver(show).observe(e);
  e.watched = true;
  show();
};

// ---- Animated logos reflecting what each tool does
const tieL = $$('.l', row.tie);
const caret = $('.caret', row.tie);
const poly = $('.poly');
const blocks = $$('g', poly);
const faces = [];
const face = (svg, m = 'rest', opts) => {
  const f = eyes(svg, m, opts);
  faces.push(f);
  return f;
};
const eye = face($('svg', row.bo), 'rest', { mono: true });

const busyLogo = {};
async function once(id, f) {
  if (busyLogo[id] || calm) return;
  busyLogo[id] = true;
  try {
    await f();
  } finally {
    busyLogo[id] = false;
  }
}

const typeTie = () =>
  once('tie', async () => {
    const s = caret.parentNode;
    const at = [-133.5, -90, -73, 0];
    s.classList.add('typing');
    for (let i = 0; i < 4; i++) {
      tieL.forEach((l, k) => {
        l.style.opacity = k < i ? 1 : 0;
      });
      caret.setAttribute('transform', `translate(${at[i]})`);
      await wait(i ? 135 : 260);
    }
    s.classList.remove('typing');
  });

const step = (i) => {
  poly.classList.add('apart');
  poly.classList.toggle('run', i >= 0);
  blocks.forEach((b, k) => b.classList.toggle('now', k === i));
};

const rest = () => poly.classList.remove('apart', 'run');

const runPoly = () =>
  once('polypary', async () => {
    step(-1);
    await wait(380);
    for (const i of [0, 1, 2]) {
      if (playing) return;
      step(i);
      await wait(260);
    }
    step(-1);
    await wait(240);
    if (!playing) rest();
  });

const hello = () =>
  once('bo', async () => {
    if (eye.mood !== 'rest') return;
    eye.set('hello');
    await wait(HELLO * 1000);
    if (eye.mood === 'hello') eye.set('rest');
    await wait(350);
    if (tool !== 'bo') eye.still();
  });

const wake = (id) => ({ tie: typeTie, polypary: runPoly, bo: hello })[id]();

addEventListener('pointermove', (e) =>
  faces.forEach((f) => {
    const r = f.svg.getBoundingClientRect();
    if (!r.width || (f === eye && tool !== 'bo')) return;
    const a = (e.clientX - r.x - r.width / 2) / innerWidth;
    const b = (e.clientY - r.y - r.height / 2) / innerHeight;
    f.to = [a * 0.34, b * 0.26];
  }),
);

(function frame(n) {
  for (let i = faces.length; i--; ) {
    const f = faces[i];
    if (!f.svg.isConnected) {
      faces.splice(i, 1);
      continue;
    }
    if (f === eye && tool !== 'bo' && !busyLogo.bo) continue;
    if (f.to) [0, 1].forEach((k) => {
      f.look[k] += (f.to[k] - f.look[k]) * 0.14;
    });
    if (calm ? f.drawn !== f.mood : f.svg.getClientRects().length) {
      f.frame(n);
      f.drawn = f.mood;
    }
  }
  requestAnimationFrame(frame);
})(performance.now());

const shrink = () => root.setProperty('--size', page.size * (page.title.length > LONG ? 0.8 : 1));
const headline = (t = page.title) => {
  h1.textContent = t;
};

function reorder() {
  const li = [...page.order, ...FIRST.order.filter((i) => !page.order.includes(i))].map((i) => row[i]);
  if (li.every((l, i) => rows.children[i] === l)) return;
  const was = li.map((l) => l.offsetTop);
  rows.append(...li);
  if (!calm) {
    li.forEach((l, i) => {
      const d = was[i] - l.offsetTop;
      if (d) {
        l.animate([{ transform: `translateY(${d}px)` }, { transform: 'none' }], {
          duration: 380,
          easing: 'cubic-bezier(.77,0,.175,1)',
        });
      }
    });
  }
}

const draw = () => {
  root.setProperty('--bg', page.background);
  root.setProperty('--fg', page.text);
  shrink();
  headline();
  FIRST.order.forEach((i) => {
    row[i].hidden = !page.order.includes(i);
  });
  reorder();
  $('#back').hidden = q(page) === q(FIRST);
  if (polyFile === PAGE) renderPolyPage();
};

$('#back').onclick = () => {
  page = structuredClone(FIRST);
  hunks = [];
  write();
};

// ---- Project files. src/page.ts is live; src/draw.ts is the code Polypary draws.
const source = (p = page) =>
  [
    'import type { Page } from "./dom";',
    '',
    'export const page: Page = {',
    ...KEYS.map((k) => `  ${k}: ${k === 'order' ? `[${p[k].map(q).join(', ')}]` : q(p[k])},`),
    '};',
    '',
  ].join('\n');

const DRAW = `import { add, logo, paint, sentence, type } from "./dom";
import { page } from "./page";

export function draw() {
  paint(page);
  headline(page.title);
  for (const id of page.order) {
    row(id);
  }
}

function headline(title: string) {
  if (title.length > 60) {
    shrink();
  }
  type(title);
}

function shrink() {
  page.size *= 0.8;
}

function row(id: string) {
  add(logo(id), sentence(id));
}
`;

const README = `# This page

Everything you see on the right comes from \`src/page.ts\`.
Change a line there and the page changes with it.

\`src/draw.ts\` is the code that draws it.
`;

let PAGE = 'src/page.ts';
let GRAPH = 'src/draw.ts';
const ORIG = {
  [PAGE]: source(),
  [GRAPH]: DRAW,
  'README.md': README,
  '.gitignore': 'dist\n',
  'dist/page.js': 'document.title = "Sandcurl";\n',
};
let own = Object.keys(ORIG);
let files = { ...ORIG };
let head = { ...ORIG };
let folders = new Set();
const show2 = { hidden: false, ignored: false };

const listed = (hidden = false, ignored = false) =>
  Object.keys(files).filter((f) => (hidden || !f.startsWith('.')) && (ignored || !f.startsWith('dist/')));
const base = (p) => p.split('/').pop();
const fi = (p) => (/\.(ts|js)/.test(p) ? I.ts : /\.md/.test(p) ? I.md : I.file.replace('class="ic"', 'class="ic fi"'));
const stateOf = (f) => (head[f] === undefined ? 'A' : files[f] !== head[f] ? 'M' : '');
const changedFiles = () => listed(true).filter(stateOf);

const diffLines = (a, b) => {
  const L = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      L[i][j] = a[i] === b[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    }
  }
  const out = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) out.push([' ', a[i++], ++j]);
    else if (i < a.length && (j >= b.length || L[i + 1][j] >= L[i][j + 1])) out.push(['-', a[i++], j]);
    else out.push(['+', b[j++], j]);
  }
  return out;
};
const changes = (f) => diffLines(head[f]?.split('\n') ?? [], files[f]?.split('\n') ?? []);
const counts = (f) => ['+', '-'].map((s) => changes(f).filter((l) => l[0] === s).length);

const color = (v) => typeof v === 'string' && !/^#(.{4}|.{8})$/.test(v) && CSS.supports('color', v);

const RULE = {
  title: [(v) => typeof v === 'string' && v.trim(), "Type '%' is not assignable to type 'string'.", 'string', 'The headline.'],
  size: [(v) => typeof v === 'number' && v >= 14 && v <= 96, 'size is a number from 14 to 96.', 'number', 'Headline size in pixels, 14 to 96.'],
  background: [color, 'background needs a color in quotes.', 'string', 'Any CSS color.'],
  text: [color, 'text needs a color in quotes.', 'string', 'Any CSS color.'],
  order: [(v) => Array.isArray(v) && v.length && v.every((x) => SAY[x]) && new Set(v).size === v.length, 'order lists "tie", "polypary" and "bo", once each.', 'Tool[]', 'The tools, top to bottom. Leave one out to hide it.'],
};

let bad = new Map();
function read() {
  const next = { ...page };
  bad = new Map();
  files[PAGE].split('\n').forEach((l, i) => {
    const m = l.match(/^\s*(\w+)\s*:\s*(.*?)\s*,?\s*$/);
    if (!m || !RULE[m[1]]) return;
    let v;
    try {
      v = JSON.parse(m[2]);
    } catch {}
    if (v !== undefined && RULE[m[1]][0](v)) next[m[1]] = v;
    else bad.set(i, m[1] === 'title' ? 'title needs some text in quotes.' : RULE[m[1]][1]);
  });
  page = next;
  draw();
}

const reload = () => {
  editors.forEach((e) => e.load());
  sync();
};

const write = () => {
  files[PAGE] = source();
  bad = new Map();
  draw();
  reload();
};

const diffText = (f) => {
  const d = changes(f);
  if (!d.some((l) => l[0] !== ' ')) return `No changes in ${f}\n`;
  return [`--- a/${f}`, `+++ b/${f}`, ...d.map(([s, t]) => s + t)].join('\n');
};

const TOK = /(\/\/.*|^#.*)|("(?:[^"\\]|\\.)*"?|`[^`]*`)|\b(export|const|import|type|from|function|for|of|if|return)\b|\b(string|number|Page)\b|\b(\d+(?:\.\d+)?)\b|\b([a-z]\w*)(?=\()|([=><*+]+)/g;
const tint = (l) => {
  let o = '';
  let at = 0;
  for (const m of l.matchAll(TOK)) {
    const k = ['c', 's', 'k', 'y', 'n', 'f', 'o'][m.slice(1).findIndex(Boolean)];
    if (m[3] === 'type' && /type\(/.test(l.slice(m.index))) continue;
    o += `${esc(l.slice(at, m.index))}<span class="${k}">${esc(m[0])}</span>`;
    at = m.index + m[0].length;
  }
  return o + esc(l.slice(at));
};

// ---- Shared editor component: real <textarea> synced with highlighted <pre>
const editors = [];
function editor(host, o = {}) {
  const box = el('div', 'ed', '<pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" wrap="off"></textarea>');
  const pre = $('pre', box);
  const ta = $('textarea', box);

  const me = {
    box,
    ta,
    file: 'src/page.ts',
    load() {
      const v = me.file.endsWith('.diff') ? diffText(me.file.slice(0, -5)) : files[me.file] ?? '';
      if (ta.value !== v) ta.value = v;
      ta.readOnly = me.file.endsWith('.diff');
      ta.setAttribute('aria-label', me.file);
      me.paint();
    },
    open(f) {
      me.file = f;
      ta.value = '';
      me.load();
      box.scrollTop = 0;
      ta.setSelectionRange(0, 0);
      me.paint();
    },
    paint() {
      const live = me.file === PAGE;
      const mod = new Set(files[me.file] === undefined ? [] : changes(me.file).filter((l) => l[0] === '+').map((l) => l[2] - 1));
      const L = ta.value.split('\n');
      const f = document.activeElement === ta;
      const head = ta.value.slice(0, ta.selectionStart).split('\n');
      const y = head.length - 1;
      const x = head[y].length;
      const diff = me.file.endsWith('.diff');

      pre.innerHTML =
        L.map(
          (l, i) =>
            `<div class="ln${i === y && (f || o.block) ? ' cur' : ''}${live && bad.has(i) ? ' bad' : ''}${mod.has(i) ? ' mod' : ''}" data-n="${i + 1}"><span class="t${diff ? (l[0] === '+' ? ' plus' : l[0] === '-' ? ' minus' : '') : ''}">${diff ? esc(l) : tint(l) || ' '}</span>${o.block && i === y && ta.selectionStart === ta.selectionEnd ? `<span class="block" style="left:${x}ch">${esc(l[x] || ' ')}</span>` : ''}</div>`,
        ).join('') + (o.block ? '<div class="ln no"></div>'.repeat(40) : '');
    },
  };

  ta.addEventListener('input', () => {
    files[me.file] = ta.value;
    if (me.file === PAGE) read();
    editors.forEach((e) => e !== me && e.load());
    me.paint();
    sync();
  });
  ['keyup', 'click', 'focus', 'blur', 'select'].forEach((n) => ta.addEventListener(n, me.paint));
  ta.addEventListener('keydown', (e) => {
    if (e.key.startsWith('Arrow') || e.key === 'Home' || e.key === 'End' || e.key === 'PageUp' || e.key === 'PageDown') {
      requestAnimationFrame(me.paint);
    }
  });

  host.append(box);
  editors.push(me);
  return me;
}

// Put the cursor on a line and bring it into view
const toLine = (ed, n) => {
  const L = ed.ta.value.split('\n');
  const y = Math.max(0, Math.min(L.length, n) - 1);
  const at = L.slice(0, y).join('\n').length + (y ? 1 : 0);
  if (!touch) ed.ta.focus({ preventScroll: true });
  ed.ta.setSelectionRange(at, at);
  ed.paint();
  $$('.ln', ed.box)[y]?.scrollIntoView({ block: 'nearest' });
};

const tree = (host, ed, { pick, filter = '', shut, hidden, ignored, menu, marks }) => {
  const f = filter.trim().toLowerCase();
  const all = [...listed(hidden, ignored), ...[...folders].map((d) => `${d}/`)].filter((p) => base(p.replace(/\/$/, '')).toLowerCase().includes(f));
  const level = (dir, depth) => {
    const pre = dir && `${dir}/`;
    const inside = all.filter((p) => p.startsWith(pre)).map((p) => p.slice(pre.length));
    const dirs = [...new Set(inside.filter((p) => p.includes('/')).map((p) => p.split('/')[0]))].sort();
    const own = inside.filter((p) => p && !p.includes('/')).sort((a, b) => a.localeCompare(b));
    const pad = `style="--d:${depth}"`;
    return (
      dirs
        .map((d) => {
          const p = pre + d;
          const open = f || !shut.has(p);
          return `<button class="dir" ${pad} data-d="${esc(p)}" aria-expanded="${!!open}">${open ? I.down : I.right}${esc(d)}</button>${open ? level(p, depth + 1) : ''}`;
        })
        .join('') +
      own
        .map((n) => {
          const p = pre + n;
          const st = stateOf(p);
          return `<button ${pad} data-f="${esc(p)}" aria-current="${ed.file === p}">${fi(p)}<span class="${st.toLowerCase()}">${esc(n)}</span>${st && marks ? `<em class="${st.toLowerCase()}">${st}</em>` : ''}</button>`;
        })
        .join('')
    );
  };
  host.innerHTML = level('', 0) || '<p class="empty">Nothing here</p>';
  $$('[data-f]', host).forEach((b) => {
    b.onclick = () => pick(b.dataset.f);
  });
  $$('[data-d]', host).forEach((b) => {
    b.onclick = () => {
      shut[shut.has(b.dataset.d) ? 'delete' : 'add'](b.dataset.d);
      sync();
    };
  });
  host.oncontextmenu = (e) => {
    const b = e.target.closest('button');
    e.preventDefault();
    menu(e, b?.dataset.f || b?.dataset.d || '', !b || !!b.dataset.d, b);
  };
};

// Type a name right in the file tree, as both editors do
const nameIn = (host, by, value, done) => {
  const i = el('input', 'naming');
  i.value = value;
  i.setAttribute('aria-label', 'Name');
  if (by) {
    by.after(i);
    by.hidden = !!value;
  } else host.prepend(i);
  let over = false;
  const end = (ok) => {
    if (over) return;
    over = true;
    const v = i.value.trim().replace(/^\/+|\/+$/g, '');
    i.remove();
    if (ok && v) done(v);
    sync();
  };
  i.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') {
      e.preventDefault();
      end(true);
    }
    if (e.key === 'Escape') end(false);
  };
  i.onblur = () => end(true);
  i.focus({ preventScroll: true });
  i.setSelectionRange(0, value.lastIndexOf('.') > 0 ? value.lastIndexOf('.') : value.length);
};

const fileOps = (host, open) => ({
  file: (dir, by) =>
    nameIn(host, by, '', (n) => {
      const p = dir ? `${dir}/${n}` : n;
      files[p] ??= '';
      open(p);
    }),
  folder: (dir, by) => nameIn(host, by, '', (n) => folders.add(dir ? `${dir}/${n}` : n)),
  rename: (p, by) =>
    nameIn(host, by, base(p), (n) => {
      const to = p.slice(0, p.length - base(p).length) + n;
      if (to === p || files[to] !== undefined) return;
      files[to] = files[p];
      delete files[p];
      moved(p, to);
    }),
  remove(p) {
    folders.delete(p);
    Object.keys(files).filter((f) => f === p || f.startsWith(`${p}/`)).forEach((f) => {
      delete files[f];
      moved(f, '');
    });
    sync();
  },
});
// The page itself is made of these, so they can't be renamed or deleted
const keep = (p) => own.some((f) => f === p || f.startsWith(`${p}/`));
const moved = (from, to) => {
  const swap = (list) => list.map((f) => (f === from ? to : f)).filter(Boolean);
  tabs = swap(tabs);
  boTabs = swap(boTabs);
  if (T.file === from) to ? T.open(to) : shutTab(from);
  if (E.file === from) to ? E.open(to) : shutBoTab(from);
};

// Move a file or folder. Every list that holds a path follows it, in all worktrees.
const move = (from, into) => {
  const to = into ? `${into}/${base(from)}` : base(from);
  if (Object.keys(files).some((f) => f === to || f.startsWith(`${to}/`)) || folders.has(to)) return note(`${base(from)} already exists there`);
  const at = (f) => (f === from || f === `${from}.diff` || f.startsWith(`${from}/`) ? to + f.slice(from.length) : f);
  const list = (l) => l.map(at);
  const keys = (o) => Object.fromEntries(Object.entries(o).map(([f, v]) => [at(f), v]));
  const set = (l) => new Set(list([...l]));
  const left = from.split('/').slice(0, -1).join('/');
  if (left) folders.add(left);
  Object.values(trees).filter(Boolean).forEach((t) => Object.assign(t, { files: keys(t.files), head: keys(t.head), folders: set(t.folders) }));
  [files, head, saved] = [files, head, saved].map(keys);
  [folders, tieShut, boShut] = [folders, tieShut, boShut].map(set);
  [own, tabs, boTabs, fileHist, POLY, polyTabs] = [own, tabs, boTabs, fileHist, POLY, polyTabs].map(list);
  [PAGE, GRAPH, T.file, E.file, polyFile] = list([PAGE, GRAPH, T.file, E.file, polyFile]);
  tieShut.delete(into);
  editors.forEach((e) => e.load());
  paintPolyBar();
  sync();
};

// ---- tie
const W = $('#w-tie');
W.innerHTML = `<div class="tbar">${LIGHTS}<b>${I.prompt}tie</b><div class="dim"><button class="tmax-btn" aria-label="Expand" title="Expand">${I.max}</button><button class="tshut-btn" aria-label="Close" title="Close">${I.x}</button></div></div><div class="tie"><div class="side"><div class="menus">${['File', 'Edit', 'View', 'Go'].map((m) => `<button aria-expanded="false" aria-haspopup="menu">${m}</button>`).join('')}<button aria-label="Command Palette" title="Command Palette">${I.cmd}</button></div><p class="root">${I.open}sandcurl</p><div class="tree"></div></div><div class="main"><div class="thead"><div class="ttabs"></div><div class="tview" hidden><button aria-label="Show source" title="Show source">${I.code}</button><button aria-label="Show preview" title="Show preview">${I.eye}</button></div></div><p class="crumb"></p><div class="tfind" hidden>${I.find}<input aria-label="Find in file" placeholder="Find" autocomplete="off" spellcheck="false"><span></span><button class="fnext" aria-label="Next match">↓</button><button class="fclose" aria-label="Close find">${I.x}</button></div><div class="mdview" hidden></div></div><div class="tfoot"><button class="where" title="Copy path"></button><button class="git" title="Show Git Diff"></button></div></div>`;

const tieRoot = $('.tie', W);
const tieMain = $('.main', W);
const tieTree = $('.tree', W);
const mdView = $('.mdview', W);
const findBar = $('.tfind', W);
const findBox = $('input', findBar);
const findStat = $('span', findBar);
const T = editor(tieMain, { block: true });
tieMain.insertBefore(T.box, mdView);

let tabs = [PAGE];
let saved = { ...files };
let mdPreview = true;
let tieShut = new Set();

const show = (f) => {
  if (!tabs.includes(f)) tabs.push(f);
  mdPreview = true;
  T.open(f);
  sync();
  if (!touch) T.ta.focus({ preventScroll: true });
};

const shutTab = (f) => {
  const i = tabs.indexOf(f);
  tabs = tabs.filter((t) => t !== f);
  if (T.file !== f) return sync();
  T.open(tabs[Math.max(0, i - 1)] || '');
  sync();
};

const jump = (f, line) => {
  show(f);
  mdPreview = false;
  sync();
  toLine(T, line);
};

const edited = () => T.ta.dispatchEvent(new Event('input'));

const toggleComment = () => {
  if (T.ta.readOnly || !T.file) return;
  const pos = T.ta.selectionStart;
  const L = T.ta.value.split('\n');
  const y = T.ta.value.slice(0, pos).split('\n').length - 1;
  L[y] = /^\s*\/\/ /.test(L[y]) ? L[y].replace('// ', '') : L[y].replace(/^(\s*)/, '$1// ');
  T.ta.value = L.join('\n');
  T.ta.setSelectionRange(pos, pos);
  edited();
};

const openFind = () => {
  findBar.hidden = false;
  findBox.focus({ preventScroll: true });
  findBox.select();
};

const nextMatch = (needle, stat) => {
  const text = T.ta.value.toLowerCase();
  const hits = [];
  for (let i = needle ? text.indexOf(needle) : -1; i >= 0; i = text.indexOf(needle, i + needle.length)) hits.push(i);
  if (stat) findStat.textContent = needle ? '0 results' : '';
  if (!hits.length) return;
  const next = hits.findIndex((h) => h >= T.ta.selectionEnd);
  const n = Math.max(0, next);
  if (stat) findStat.textContent = `${n + 1} of ${hits.length}`;
  T.ta.setSelectionRange(hits[n], hits[n] + needle.length);
  T.paint();
  $('.ln.cur', T.box)?.scrollIntoView({ block: 'nearest' });
};
const stepFind = () => nextMatch(findBox.value.toLowerCase(), true);
const shutFind = () => {
  findBar.hidden = true;
  T.ta.focus({ preventScroll: true });
};
findBox.oninput = () => {
  T.ta.setSelectionRange(0, 0);
  stepFind();
};
findBox.onkeydown = (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    stepFind();
  }
  if (e.key === 'Escape') {
    e.stopPropagation();
    shutFind();
  }
};
$('.fnext', findBar).onclick = stepFind;
$('.fclose', findBar).onclick = shutFind;

const word = () => {
  const v = T.ta.value;
  if (T.ta.selectionStart !== T.ta.selectionEnd) return v.slice(T.ta.selectionStart, T.ta.selectionEnd);
  return (v.slice(0, T.ta.selectionStart).match(/\w*$/)[0] || '') + (v.slice(T.ta.selectionStart).match(/^\w*/)[0] || '');
};

const markdown = (t) =>
  t
    .trim()
    .split(/\n{2,}/)
    .map((b) => {
      const text = esc(b.replace(/^#+ /, '')).replace(/\n/g, ' ').replace(/`([^`]+)`/g, '<code>$1</code>');
      return b.startsWith('#') ? `<h2>${text}</h2>` : `<p>${text}</p>`;
    })
    .join('');

let noteT = 0;
let noteText = '';
const note = (t) => {
  noteText = t;
  clearTimeout(noteT);
  noteT = setTimeout(() => {
    noteText = '';
    sync();
  }, 2200);
  sync();
};
const copy = (t) => navigator.clipboard?.writeText(t).then(() => note('Copied'), () => note('Could not copy'));

const run = {
  newFile: () => tieOps.file(''),
  newFolder: () => tieOps.folder(''),
  save() {
    if (files[T.file] !== undefined) saved[T.file] = files[T.file];
  },
  closeTab: () => T.file && shutTab(T.file),
  settings: () => tieSettings(),
  quit: () => go(''),
  undo: () => document.execCommand('undo'),
  redo: () => document.execCommand('redo'),
  cut: () => document.execCommand('cut'),
  copy: () => document.execCommand('copy'),
  paste: () =>
    navigator.clipboard?.readText().then(
      (t) => document.execCommand('insertText', false, t),
      () => note('Press ctrl+v to paste'),
    ),
  selectAll: () => {
    T.ta.select();
    T.paint();
  },
  nextMatch: () => nextMatch(word().toLowerCase()),
  find: openFind,
  comment: toggleComment,
  hidden: () => (show2.hidden = !show2.hidden),
  ignored: () => (show2.ignored = !show2.ignored),
  showDiff: () => {
    const f = files[T.file] !== undefined && stateOf(T.file) ? T.file : changedFiles()[0] || PAGE;
    show(`${f}.diff`);
  },
  mdPreview: () => {
    if (!T.file.endsWith('.md')) return show('README.md');
    mdPreview = !mdPreview;
  },
  palette: () => palette('>'),
  goFile: () => palette(''),
  goLine: () => palette(':'),
  goDef: () => {
    const w = word();
    const re = new RegExp(`(function|const) ${w}\\b`);
    const f = w && /^\w+$/.test(w) && listed().find((n) => re.test(files[n]));
    if (!f) return note('No definition found');
    jump(f, files[f].split('\n').findIndex((l) => re.test(l)) + 1);
  },
};
const FOCUSES = ['palette', 'goFile', 'goLine', 'find', 'quit', 'settings', 'newFile', 'newFolder'];

const MENU = {
  File: [['New File', '', 'newFile'], ['New Folder', '', 'newFolder'], 0, ['Save', 'ctrl+s', 'save'], ['Close Tab', 'ctrl+w', 'closeTab'], 0, ['Settings', 'ctrl+o', 'settings'], 0, ['Quit', 'ctrl+q', 'quit']],
  Edit: [['Undo', 'ctrl+z', 'undo'], ['Redo', 'ctrl+y', 'redo'], 0, ['Cut', 'ctrl+x', 'cut'], ['Copy', 'ctrl+c', 'copy'], ['Paste', 'ctrl+v', 'paste'], ['Select All', 'ctrl+a', 'selectAll'], ['Select Next Match', 'ctrl+n', 'nextMatch'], 0, ['Find', 'ctrl+f', 'find'], ['Toggle Comment', 'ctrl+_', 'comment']],
  View: [['Hidden Files', '', 'hidden'], ['Ignored Files', '', 'ignored'], 0, ['Command Palette', 'ctrl+p', 'palette'], ['Show Git Diff', 'ctrl+g', 'showDiff'], ['Markdown Preview', 'ctrl+e', 'mdPreview']],
  Go: [['Go to File', '', 'goFile'], ['Go to Line', '', 'goLine'], ['Go to Definition', 'ctrl+d', 'goDef']],
};

let pop = null;
let popBy = null;
const closePop = () => {
  pop?.remove();
  pop = null;
  popBy?.setAttribute('aria-expanded', 'false');
  popBy = null;
};

const tieMenu = (items, x, y) => {
  closePop();
  pop = el('div', 'pop');
  items.forEach((i) => {
    if (!i) return pop.append(el('hr'));
    const [label, key, act] = i;
    const k = el('button', '', `<span>${act in show2 ? (show2[act] ? '[x] ' : '[ ] ') : ''}${label}</span><kbd>${key}</kbd>`);
    k.disabled = !act;
    k.onpointerdown = (e) => e.preventDefault();
    k.onclick = () => {
      closePop();
      if (typeof act === 'function') return act();
      if (FOCUSES.includes(act)) return run[act]();
      T.ta.focus({ preventScroll: true });
      run[act]();
      sync();
    };
    pop.append(k);
  });
  W.append(pop);
  pop.style.left = `${Math.max(8, Math.min(x, W.clientWidth - pop.offsetWidth - 8))}px`;
  pop.style.top = `${Math.max(8, Math.min(y, W.clientHeight - pop.offsetHeight - 8))}px`;
};

const openMenu = (b) => {
  const w = W.getBoundingClientRect();
  const r = b.getBoundingClientRect();
  tieMenu(MENU[b.textContent], r.x - w.x - 8, r.bottom - w.y + 1);
  popBy = b;
  b.setAttribute('aria-expanded', 'true');
};

$$('.menus button', W).forEach((b, i) => {
  b.onpointerdown = (e) => e.preventDefault();
  b.onclick = () => (i === 4 ? run.goFile() : popBy === b ? closePop() : openMenu(b));
  b.onpointerenter = () => popBy && i < 4 && popBy !== b && openMenu(b);
});

// Breadcrumbs: a folder shows itself in the tree, a › lists what is inside the folder before it
const inFolder = (dir) => {
  const pre = dir && `${dir}/`;
  const inside = [...listed(show2.hidden, show2.ignored), ...[...folders].map((d) => `${d}/`)].filter((p) => p.startsWith(pre)).map((p) => p.slice(pre.length));
  return {
    dirs: [...new Set(inside.filter((p) => p.includes('/')).map((p) => p.split('/')[0]))].sort().map((d) => pre + d),
    own: inside.filter((p) => p && !p.includes('/')).sort().map((f) => pre + f),
  };
};

const browse = (dir, by) => {
  const { dirs, own } = inFolder(dir);
  const up = dir.split('/').slice(0, -1).join('/');
  const w = W.getBoundingClientRect();
  const r = by.getBoundingClientRect();
  const top = r.bottom - w.y + 1;
  tieMenu(
    [
      ...(dir ? [[`${I.back}Back to ${esc(base(up) || 'sandcurl')}`, '', () => browse(up, by)], null] : []),
      ...dirs.map((d) => [`${I.open}${esc(base(d))}`, '', () => browse(d, by)]),
      ...own.map((f) => [`${fi(f)}${esc(base(f))}`, '', () => show(f)]),
    ],
    r.x - w.x,
    top,
  );
  pop.classList.add('browse');
  pop.style.top = `${top}px`;
  pop.style.maxHeight = `${W.clientHeight - top - 8}px`;
  if (own.includes(T.file)) $$('button', pop)[(dir ? 1 : 0) + dirs.length + own.indexOf(T.file)].classList.add('sel');
  popBy = by;
  by.setAttribute('aria-expanded', 'true');
};

const reveal = (dir) => {
  dir.split('/').forEach((_, i, a) => tieShut.delete(a.slice(0, i + 1).join('/')));
  closePop();
  sync();
  const b = $$('[data-d]', tieTree).find((d) => d.dataset.d === dir) || $('.root', W);
  b.classList.add('at');
  b.scrollIntoView({ block: 'nearest' });
};

const crumbs = () => {
  const dirs = T.file.split('/').slice(0, -1);
  const paths = ['', ...dirs.map((_, i) => dirs.slice(0, i + 1).join('/'))];
  const name = (d) => esc(base(d) || 'sandcurl');
  $('.root', W).classList.remove('at');
  $('.crumb', W).innerHTML =
    T.file &&
    `${paths.map((d) => `<button data-to="${esc(d)}" title="Show in explorer">${name(d)}</button><button class="sep" data-to="${esc(d)}" aria-haspopup="menu" aria-expanded="false" aria-label="List ${name(d)}">›</button>`).join('')}<b>${esc(base(T.file))}</b>`;
  $$('.crumb button', W).forEach((b) => {
    const d = b.dataset.to;
    b.onclick = () => (!b.matches('.sep') ? reveal(d) : popBy === b ? closePop() : browse(d, b));
  });
};

// Minimap, only in the expanded window: four lines a row, one pixel a letter, the lines on screen marked
const MAP = { width: 96, line: 5.5, row: 22 };
const map = el('canvas', 'tmap');
map.setAttribute('aria-hidden', 'true');
T.box.append(map);

const mapView = () => {
  const n = T.ta.value.split('\n').length;
  const rows = Math.floor(T.box.clientHeight / MAP.row);
  const first = Math.min(n - 1, Math.floor(T.box.scrollTop / MAP.row));
  const shown = Math.min(n - first, rows);
  const fits = rows * 4;
  const top = n <= fits ? 0 : Math.min(n - fits, Math.floor((first * (n - fits)) / Math.max(1, n - shown)));
  return { n, first, shown, fits, top };
};

const drawMap = () => {
  if (!W.classList.contains('wide') || T.box.hidden) return;
  const { n, first, shown, fits, top } = mapView();
  const count = Math.min(fits, n - top);
  const dpr = devicePixelRatio;
  map.width = MAP.width * dpr;
  map.height = count * MAP.line * dpr;
  map.style.height = `${count * MAP.line}px`;
  const c = map.getContext('2d');
  c.scale(dpr, dpr);
  c.fillStyle = '#264f78';
  c.fillRect(0, (first - top) * MAP.line, MAP.width, shown * MAP.line);
  const inks = {};
  $$('.ln:not(.no)', T.box)
    .slice(top, top + count)
    .forEach((ln, i) => {
      const y = i * MAP.line;
      const on = i + top >= first && i + top < first + shown;
      const mod = ln.classList.contains('mod');
      if (mod) {
        c.fillStyle = '#e2c08d';
        c.fillRect(0, y, on ? MAP.width : 2, MAP.line);
      }
      let x = 3;
      $('.t', ln).childNodes.forEach((t) => {
        const by = t.nodeType === Node.TEXT_NODE ? t.parentNode : t;
        c.fillStyle = mod && on ? '#634620' : (inks[by.className] ??= getComputedStyle(by).color);
        c.globalAlpha = mod && on ? 1 : 0.75;
        for (const ch of t.textContent) {
          if (ch.trim()) c.fillRect(x, y + 1, 1, 2.75);
          x += 1;
        }
      });
      c.globalAlpha = 1;
    });
};

map.onpointerdown = (e) => {
  e.preventDefault();
  map.setPointerCapture(e.pointerId);
  const at = (m) => m.clientY - map.getBoundingClientRect().top;
  const slider = () => {
    const { first, top, shown } = mapView();
    return [(first - top) * MAP.line, shown * MAP.line];
  };
  const to = (y) => {
    const { n, shown, fits } = mapView();
    const travel = (Math.min(n, fits) - shown) * MAP.line;
    if (travel > 0) T.box.scrollTop = Math.min(1, Math.max(0, y / travel)) * (n - shown) * MAP.row;
  };
  const [y, h] = slider();
  if (at(e) < y || at(e) > y + h) to(at(e) - h / 2);
  const grab = at(e) - slider()[0];
  map.onpointermove = (m) => to(at(m) - grab);
  map.onpointerup = map.onpointercancel = () => {
    map.onpointermove = null;
  };
};
T.box.addEventListener('scroll', drawMap);
new ResizeObserver(drawMap).observe(T.box);

// Drag a tab along the strip, or a file or folder into another folder
const drag = (e, moves, ends) => {
  const from = [e.clientX, e.clientY];
  let on = false;
  const stop = (m) => {
    ['pointermove', 'pointerup', 'pointercancel', 'keydown'].forEach((n) => removeEventListener(n, step, true));
    if (!on) return;
    W.classList.remove('dragging');
    const mute = (c) => c.stopPropagation();
    addEventListener('click', mute, { capture: true, once: true });
    setTimeout(() => removeEventListener('click', mute, true));
    ends?.(m.type === 'pointerup');
  };
  const step = (m) => {
    if (m.type === 'keydown') {
      if (m.key !== 'Escape') return;
      m.stopPropagation();
    }
    if (m.type !== 'pointermove') return stop(m);
    on ||= Math.hypot(m.clientX - from[0], m.clientY - from[1]) > 4;
    if (!on) return;
    W.classList.add('dragging');
    moves(m, document.elementFromPoint(m.clientX, m.clientY));
  };
  ['pointermove', 'pointerup', 'pointercancel', 'keydown'].forEach((n) => addEventListener(n, step, true));
};

$('.ttabs', W).addEventListener('pointerdown', (e) => {
  const strip = e.currentTarget;
  const s = e.target.closest('.ttabs > span');
  if (e.button || !s || e.target.closest('.x')) return;
  e.preventDefault();
  const f = tabs[[...strip.children].indexOf(s)];
  show(f);
  drag(e, (m, over) => {
    const to = [...strip.children].indexOf(over?.closest('.ttabs > span'));
    const at = tabs.indexOf(f);
    if (to < 0 || to === at) return;
    const b = strip.children[to].getBoundingClientRect();
    const mid = b.x + b.width / 2;
    if (to > at ? m.clientX < mid : m.clientX > mid) return;
    tabs.splice(to, 0, ...tabs.splice(at, 1));
    sync();
  });
});

tieTree.addEventListener('pointerdown', (e) => {
  const b = e.target.closest('button');
  if (e.button || !b) return;
  const pathOf = (r) => r.dataset.f || r.dataset.d;
  const under = (p, dir) => !dir || p === dir || p.startsWith(`${dir}/`);
  const p = pathOf(b);
  const parent = (f) => f.split('/').slice(0, -1).join('/');
  const ghost = b.cloneNode(true);
  ghost.classList.add('ghost');
  let into = null;
  drag(
    e,
    (m, over) => {
      const r = over?.closest('.tree button');
      into = r ? r.dataset.d || parent(r.dataset.f) : over?.closest('.side') && !over.closest('.menus') ? '' : null;
      if (into === parent(p) || (into && under(into, p))) into = null;
      $$('button', tieTree).forEach((x) => {
        x.classList.toggle('gone', under(pathOf(x), p));
        x.classList.toggle('band', into !== null && under(pathOf(x), into));
      });
      const w = W.getBoundingClientRect();
      const t = tieTree.getBoundingClientRect();
      if (!ghost.isConnected) W.append(ghost);
      ghost.style.cssText += `;left:${t.x - w.x}px;width:${t.width}px;top:${m.clientY - w.y + 12}px`;
    },
    (ok) => {
      ghost.remove();
      if (ok && into !== null) move(p, into);
      else sync();
    },
  );
});

const tieOps = fileOps(tieTree, show);
const tieFileMenu = (e, p, isDir, by) => {
  const w = W.getBoundingClientRect();
  const dir = isDir ? p : p.split('/').slice(0, -1).join('/');
  const at = isDir ? by : null;
  const own = p && !keep(p);
  tieMenu(
    [
      ['New File', '', () => tieOps.file(dir, at)],
      ['New Folder', '', () => tieOps.folder(dir, at)],
      0,
      ['Rename', '', own && !isDir && (() => tieOps.rename(p, by))],
      ['Delete', '', own && (() => tieOps.remove(p))],
      0,
      ['Find in Folder', '', () => palette(`%${dir ? `${dir}/ ` : ''}`)],
      0,
      ['Copy Full Path', '', () => copy(`~/code/sandcurl/${p}`)],
      ['Copy Relative Path', '', () => copy(p || '.')],
    ],
    e.clientX - w.x,
    e.clientY - w.y,
  );
};

$('.tmax-btn', W).onclick = () => W.classList.toggle('wide');
$('.tshut-btn', W).onclick = () => go('');
$('.where', W).onclick = () => T.file && copy(T.file);
$('.git', W).onclick = () => run.showDiff();
$$('.tview button', W).forEach((b, i) => {
  b.onclick = () => {
    mdPreview = !!i;
    sync();
    if (!i && !touch) T.ta.focus({ preventScroll: true });
  };
});

// Prefixes from the real palette: % text, @ symbols, > commands, # tabs, : lines
const HINT = '<span>%</span> text  <span>@</span> symbols  <span>&gt;</span> commands  <span>#</span> tabs  <span>:</span> line';
function palette(seed = '') {
  closePop();
  pop = el('div', 'pop pal', `<label>${I.cmd}<input aria-label="Go to file" autocomplete="off" spellcheck="false"></label><hr><div role="listbox"></div><p class="hint">${HINT}</p>`);
  const box = $('input', pop);
  const list = $('div', pop);
  box.value = seed;
  let at = 0;

  const found = () => {
    const v = box.value;
    const w = v.slice(1).trim().toLowerCase();
    const has = (t) => t.toLowerCase().includes(w);
    if (v[0] === ':') {
      const n = parseInt(w, 10);
      const max = T.ta.value.split('\n').length;
      return n >= 1 ? [[`Go to line ${Math.min(n, max)}`, () => toLine(T, n)]] : [[`Type a line number, 1 to ${max}`]];
    }
    if (v[0] === '>') {
      return Object.values(MENU).flat().filter((i) => i && i[2] !== 'palette' && has(i[0])).map(([t, k, a]) => [
        `${t}<kbd>${k}</kbd>`,
        () => {
          run[a]();
          if (!FOCUSES.includes(a)) sync();
        },
      ]);
    }
    if (v[0] === '#') return tabs.filter(has).map((f) => [fi(f) + esc(f), () => show(f)]);
    const code = (re) =>
      listed().flatMap((f) => files[f].split('\n').flatMap((l, i) => (re(l, f) ? [[`${esc(l.trim())}<kbd>${base(f)}:${i + 1}</kbd>`, () => jump(f, i + 1)]] : [])));
    if (v[0] === '@') return code((l) => /\b(function|const) \w+ ?[=:(]/.test(l) && has(l));
    if (v[0] === '%') {
      const [, dir, text] = v.slice(1).match(/^(\S+\/ )?(.*)$/);
      return text ? code((l, f) => f.startsWith((dir || '').trim()) && l.toLowerCase().includes(text.toLowerCase())) : [];
    }
    return listed().filter((f) => f.toLowerCase().includes(v.trim().toLowerCase())).map((f) => [fi(f) + esc(f), () => show(f)]);
  };

  const fill = () => {
    const hits = found().slice(0, 12);
    at = Math.max(0, Math.min(at, hits.length - 1));
    list.replaceChildren(
      ...hits.map(([html, act], i) => {
        const b = el('button', i === at ? 'sel' : '', html);
        b.onclick = () => {
          if (!act) return box.focus();
          closePop();
          act();
        };
        return b;
      }),
    );
    if (!hits.length) list.append(el('p', '', 'Nothing here'));
  };
  box.oninput = () => {
    at = 0;
    fill();
  };
  box.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      $('.sel', list)?.click();
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      at += e.key === 'ArrowDown' ? 1 : -1;
      fill();
    }
  };
  fill();
  W.append(pop);
  box.focus({ preventScroll: true });
}

const THEMES = {
  auto: ['#66d9ef', '#e6db74', '#ae81ff', '#a6e22e', '#f92672', '#66d9ef', '#75715e'],
  dracula: ['#ff79c6', '#f1fa8c', '#bd93f9', '#50fa7b', '#ff79c6', '#8be9fd', '#6272a4'],
  nord: ['#81a1c1', '#a3be8c', '#b48ead', '#88c0d0', '#81a1c1', '#8fbcbb', '#616e88'],
  'github-dark': ['#ff7b72', '#a5d6ff', '#79c0ff', '#d2a8ff', '#ff7b72', '#ffa657', '#8b949e'],
  gruvbox: ['#fb4934', '#b8bb26', '#d3869b', '#8ec07c', '#fe8019', '#fabd2f', '#928374'],
};
let theme = 'auto';
let explorer = 'Default';
const WIDTHS = { Narrow: 200, Default: 236, Wide: 300 };

function tieSettings(at = 'Appearance') {
  closePop();
  pop = el('div', 'pop tset', `<nav><button class="back">← Settings</button>${['Appearance', 'Files', 'Layout', 'Keybindings'].map((n) => `<button class="${n === at ? 'sel' : ''}" data-s="${n}">${n}</button>`).join('')}</nav><div class="tpane"><p class="tt">${at}</p></div>`);
  const pane = $('.tpane', pop);
  const option = (name, about, value, choices, set) => {
    const r = el('div', 'topt', `<div><b>${name}</b><p>${about}</p></div><button>${value} ▾</button>`);
    $('button', r).onclick = () => {
      const old = $('.tlist', pop);
      old?.remove();
      if (old?.parentNode === r) return;
      const l = el('div', 'tlist');
      choices.forEach((c) => {
        const b = el('button', c === value ? 'sel' : '', c);
        b.onclick = () => {
          set(c);
          sync();
          tieSettings(at);
        };
        l.append(b);
      });
      r.append(l);
    };
    pane.append(r);
  };
  const flag = (k) => [show2[k] ? 'on' : 'off', ['on', 'off'], (v) => (show2[k] = v === 'on')];
  if (at === 'Appearance') {
    option('Syntax theme', "Color scheme used to highlight code; auto uses the editor's own scheme.", theme, Object.keys(THEMES), (t) => {
      theme = t;
      'ksnfoyc'.split('').forEach((v, i) => W.style.setProperty(`--${v}`, THEMES[t][i]));
    });
    pane.append(el('p', 'tt', 'Preview'), el('pre', '', DRAW.split('\n').slice(11, 18).map((l, i) => `<div><i>${i + 1}</i>${tint(l)}</div>`).join('')));
  }
  if (at === 'Files') {
    option('Show hidden files', 'List files and folders whose names start with a dot in the explorer.', ...flag('hidden'));
    option('Show ignored files', 'List files and folders matched by .gitignore in the explorer.', ...flag('ignored'));
  }
  if (at === 'Layout') {
    option('Explorer width', 'Width of the file explorer.', explorer, Object.keys(WIDTHS), (w) => {
      explorer = w;
      tieRoot.style.setProperty('--side', `${WIDTHS[w]}px`);
    });
  }
  if (at === 'Keybindings') {
    Object.values(MENU).flat().filter((i) => i && i[1]).sort((a, b) => a[0].localeCompare(b[0])).forEach(([t, k]) => pane.append(el('p', 'tkey', `<span>${t}</span><kbd>${k}</kbd>`)));
  }
  $('.back', pop).onclick = closePop;
  $$('[data-s]', pop).forEach((b) => {
    b.onclick = () => tieSettings(b.dataset.s);
  });
  W.append(pop);
}

W.addEventListener('pointerdown', (e) => {
  if (pop && !e.target.closest('.pop,.menus,.crumb')) closePop();
  hideDoc();
});

let doc = null;
let docT = 0;
const hideDoc = () => {
  clearTimeout(docT);
  doc?.remove();
  doc = null;
};

if (!touch) {
  T.box.addEventListener('scroll', hideDoc);
  T.ta.addEventListener('pointerleave', hideDoc);
  T.ta.addEventListener('pointermove', (e) => {
    hideDoc();
    if (e.buttons || pop || T.file !== PAGE) return;
    docT = setTimeout(() => {
      const p = $('.ln .t', T.box);
      if (!p) return;
      const r = p.getBoundingClientRect();
      const ch = $('.block', T.box)?.offsetWidth || 8.4;
      const y = Math.floor((e.clientY - r.y) / 22);
      const x = Math.floor((e.clientX - r.x) / ch);
      const l = T.ta.value.split('\n')[y];
      if (!l || x < 0 || x >= l.length) return;
      const m = l.match(/^\s*(\w+)\s*:/);
      const k = m && RULE[m[1]] && m[1];
      const html = bad.has(y)
        ? `<p class="err">${esc(bad.get(y))}</p>`
        : k
          ? `<p>(property) <span class="y">${k}</span>: <span class="k">${RULE[k][2]}</span></p><p class="doc-desc">${RULE[k][3]}</p>`
          : '';
      if (!html) return;
      doc = el('div', 'pop doc', html);
      W.append(doc);
      const w = W.getBoundingClientRect();
      const top = r.y - w.y + (y + 1) * 22 + 3;
      doc.style.left = `${Math.max(12, Math.min(e.clientX - w.x - 10, w.width - doc.offsetWidth - 14))}px`;
      doc.style.top = `${top + doc.offsetHeight > w.height - 50 ? top - doc.offsetHeight - 28 : top}px`;
    }, 400);
  });
}

// ---- Polypary: draw.ts & page.ts call/data graphs
const cards = [
  ['draw', 4, 175, 0, 350, '', [['<i>paint</i>(page);'], ['<u>headline</u>(page.title);', 1, ''], ['<span class="k">for</span> (<span class="k">const</span> id <span class="k">of</span> page.order) {'], ['  <u class="loop">row</u>(id);', 3, 'loop'], ['}']], '.page h1', [], 'export'],
  ['headline', 12, 0, 232, 326, 'title: <span class="s">string</span>', [['<span class="k">if</span> (title.length &gt; <span class="n">60</span>) {'], ['  <u class="cond">shrink</u>();', 2, 'cond'], ['}'], ['<i>type</i>(title);']], '.page h1', [0], ''],
  ['shrink', 19, 52, 476, 222, '', [['page.size *= <span class="n">0.8</span>;']], '.page h1', [0, 1], ''],
  ['row', 23, 374, 232, 326, 'id: <span class="s">string</span>', [['<i>add</i>(logo(id), sentence(id));']], '.rows', [0], ''],
];

const P = $('#w-polypary');
P.innerHTML = `<div class="pside"><div class="ptop">${LIGHTS}<button class="pside-btn" aria-label="Hide sidebar" title="Hide sidebar">${I.side}</button></div><div class="pfiles"></div></div><div class="pmain"><div class="pbar"><button class="pside-btn pshow" aria-label="Show sidebar" title="Show sidebar" hidden>${I.side}</button><div class="ptabs"></div><div class="pactions"><button class="popen" aria-label="Open file" title="Open file">${I.openFile}</button><button class="zout" aria-label="Zoom out" title="Zoom out">${I.less}</button><button class="zin" aria-label="Zoom in" title="Zoom in">${I.plus}</button><button class="zfit" aria-label="Show everything" title="Show everything">${I.max}</button></div></div><div class="canvas"><div class="graph graph-draw"><svg aria-hidden="true">${[
  ['M270 150V188Q270 196 262 196H171Q163 196 163 204V222', 163, 222, '#8a8a8a', 1],
  ['M430 150V188Q430 196 438 196H529Q537 196 537 204V222', 537, 222, '#0a93ff', 3],
  ['M163 393V466', 163, 466, '#f0ac33', 2],
]
  .map(([d, x, y, c, to]) => `<path data-to="${to}" stroke="${c}" d="${d}"/><path data-to="${to}" fill="${c}" d="M${x} ${y + 9}l-5 -10h10z"/>`)
  .join('')}</svg>${cards
  .map(
    ([n, line, x, y, w, params, body, , , ex], i) =>
      `<div class="card" role="button" tabindex="0" style="left:${x}px;top:${y}px;width:${w}px"><header><i>${i + 1}</i>${n}${ex ? `<em>${ex}</em>` : ''}<button class="edit-at" data-line="${line}" title="Open in your editor">line ${line}</button></header>${params ? `<div class="params">${params}</div>` : ''}<pre>${body
        .map(
          ([t, to, c], k) =>
            `<span class="r" data-n="${line + 1 + k}"><code>${t.replace(/<\/?i>/g, '').replace('<u', `<u data-jump="${to}"`)}</code>${to ? `<button class="jump ${c}" data-jump="${to}">${to + 1}</button>` : ''}</span>`,
        )
        .join('')}</pre></div>`,
  )
  .join('')}</div><div class="graph graph-page" hidden></div><p class="pempty" hidden>Open a file to draw it</p></div><div class="legend"><span><i>1</i>Run order</span>${[
  ['#8a8a8a', 'Direct call'],
  ['#f0ac33', 'Conditional call'],
  ['#0a93ff', 'Call in a loop'],
]
  .map(([c, t]) => `<span><svg viewBox="0 0 26 8" stroke="${c}" aria-hidden="true"><path d="M0 4h20"/><path fill="${c}" stroke="none" d="M26 4l-8-4v8z"/></svg>${t}</span>`)
  .join('')}</div></div>`;

const C = $$('.graph-draw .card', P);
const wires = $$('.graph-draw > svg path', P);
const graphDraw = $('.graph-draw', P);
const graphPage = $('.graph-page', P);
const pside = $('.pside', P);
let polyFile = GRAPH;

function renderPolyPage() {
  graphPage.innerHTML = `<div class="card sel" style="left:90px;top:90px;width:520px"><header><i>1</i>on load<button class="edit-at" data-line="3" title="Open in your editor">line 3</button></header><pre>${files[PAGE].split('\n').slice(2).filter(Boolean).map((l, i) => `<span class="r" data-n="${3 + i}"><code>${tint(l)}</code></span>`).join('')}</pre></div>`;
}

let POLY = [GRAPH, PAGE];
let polyTabs = [GRAPH];

function paintPolyBar() {
  $('.pfiles', P).innerHTML = POLY.map((f) => `<button class="pfile" data-pf="${f}" aria-current="${f === polyFile}">${I.ts}${base(f)}</button>`).join('');
  $('.ptabs', P).innerHTML = polyTabs.map((f) => `<span class="ptab${f === polyFile ? ' sel' : ''}"><button data-pf="${f}">${I.ts}${base(f)}</button><button class="x" data-px="${f}" aria-label="Close ${base(f)}">${I.x}</button></span>`).join('');
  $$('[data-pf]', P).forEach((b) => {
    b.onclick = () => switchPolyFile(b.dataset.pf);
  });
  $$('[data-px]', P).forEach((b) => {
    b.onclick = () => {
      polyTabs = polyTabs.filter((f) => f !== b.dataset.px);
      if (b.dataset.px === polyFile) switchPolyFile(polyTabs.at(-1) || '');
      else paintPolyBar();
    };
  });
}

function switchPolyFile(f) {
  polyFile = f;
  if (f && !polyTabs.includes(f)) polyTabs.push(f);
  stop();
  pick(-1);
  paintPolyBar();
  const isDraw = f === GRAPH;
  graphDraw.hidden = !isDraw;
  graphPage.hidden = f !== PAGE;
  $('.pempty', P).hidden = !!f;
  $('.legend', P).hidden = !isDraw;
  if (f === PAGE) renderPolyPage();
  fit();
  if (isDraw && tool === 'polypary') play();
}

// "line 4" opens your editor there, and here that is tie
P.addEventListener('click', (e) => {
  const b = e.target.closest('.edit-at');
  if (!b) return;
  const f = polyFile;
  go('tie');
  jump(f, +b.dataset.line);
});

let openList = null;
const shutOpenList = () => {
  openList?.remove();
  openList = null;
};
$('.popen', P).onclick = () => {
  if (openList) return shutOpenList();
  openList = el('div', 'bmenu pmenu', `<p>sandcurl</p>${POLY.map((f) => `<button data-pf="${f}">${I.ts}${base(f)}</button>`).join('')}`);
  $$('button', openList).forEach((b) => {
    b.onclick = () => {
      shutOpenList();
      switchPolyFile(b.dataset.pf);
    };
  });
  $('.pmain', P).append(openList);
};
P.addEventListener('pointerdown', (e) => {
  if (!e.target.closest('.pmenu,.popen')) shutOpenList();
});

const lit = (s) => {
  $$('.lit').forEach((e) => e.classList.remove('lit'));
  if (s) $(s).classList.add('lit');
};

let picked = -1;
let ticket = 0;
let playing = false;
let zoomScale = 1;

const pick = (i) => {
  picked = i;
  C.forEach((c, k) => {
    c.classList.toggle('sel', k === i);
    c.classList.toggle('faint', i >= 0 && k !== i && !cards[i][8].includes(k));
  });
  wires.forEach((l) => {
    const to = +l.dataset.to;
    l.classList.toggle('faint', i >= 0 && to !== i && !cards[i][8].includes(to));
  });
  lit(i >= 0 ? cards[i][7] : '');
};

const stop = () => {
  ticket++;
  if (playing) {
    playing = false;
    rest();
  }
  C.forEach((c) => c.classList.remove('run'));
};

const at = (i) => {
  C.forEach((c, k) => c.classList.toggle('run', k === i));
  step(i === 0 ? 0 : i === 3 ? 2 : 1);
  const b = $('.canvas', P);
  const c = C[i];
  if (b.scrollWidth > b.clientWidth + 4 || b.scrollHeight > b.clientHeight + 4) {
    const r = c.getBoundingClientRect();
    const v = b.getBoundingClientRect();
    b.scrollBy({
      left: r.x + r.width / 2 - v.x - v.width / 2,
      top: r.y + r.height / 2 - v.y - v.height / 2,
      behavior: calm ? 'auto' : 'smooth',
    });
  }
};

C.forEach((c, i) => {
  c.onclick = (e) => {
    if (e.target.closest('.edit-at')) return;
    const j = e.target.closest('[data-jump]');
    stop();
    if (j) {
      pick(+j.dataset.jump);
      return;
    }
    pick(picked === i ? -1 : i);
  };
  c.onkeydown = (e) => {
    if (e.target === c && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      stop();
      pick(picked === i ? -1 : i);
    }
  };
});

$('.canvas', P).onclick = (e) => {
  if (!e.target.closest('.card')) {
    stop();
    pick(-1);
  }
};

$$('.pside-btn', P).forEach((b) => {
  b.onclick = () => {
    const off = pside.classList.toggle('collapsed');
    $('.pshow', P).hidden = !off;
  };
});

// Walks the cards in run order; the page itself stays as it is
async function play() {
  pick(-1);
  stop();
  const me = ticket;
  playing = true;
  const order = [0, 1, ...(page.title.length > LONG ? [2, 1] : []), ...page.order.flatMap(() => [0, 3])];
  for (const i of order) {
    at(i);
    await wait(i ? 430 : 260);
    if (me !== ticket) return;
  }
  playing = false;
  C.forEach((c) => c.classList.remove('run'));
  rest();
}

const fit = () => {
  const b = $('.canvas', P);
  const baseZoom = Math.max(0.4, Math.min(1.15, (b.clientWidth - 36) / 700, (b.clientHeight - 30) / 566));
  const z = baseZoom * zoomScale;
  graphDraw.style.zoom = z;
  graphPage.style.zoom = z;
};
const zoom = (by) => () => {
  zoomScale = by ? Math.min(2, Math.max(0.6, zoomScale * by)) : 1;
  fit();
};
$('.zout', P).onclick = zoom(0.8);
$('.zin', P).onclick = zoom(1.25);
$('.zfit', P).onclick = zoom();
new ResizeObserver(fit).observe($('.canvas', P));
paintPolyBar();

// ---- Bo
const B = $('#w-bo');
B.innerHTML = `<div class="bbar"><div>${LIGHTS}<div class="pill layouts">${[
  ['code', 'code', 'Code layout ⌘1'],
  ['both', 'both', 'Split layout ⌘2'],
  ['talk', 'chat', 'Chat layout ⌘3'],
]
  .map(([l, i, t]) => `<button data-l="${l}" aria-label="${t}" title="${t}">${I[i]}</button>`)
  .join('')}</div></div><div class="pill mid"><button class="bproject" aria-label="Project">${I.folder}<b>sandcurl</b>${I.down}</button><i>/</i><button class="bbranch" aria-label="Worktree">${I.branch}<b></b>${I.down}</button><button class="count"></button><s></s><button class="bfind" aria-label="Search" title="Search">${I.find}</button></div><div><div class="pill"><button class="bterm-btn" aria-label="Terminal" title="Terminal">${I.term}</button><button class="bcube-btn" aria-label="Agents and skills" title="Agents and skills">${I.cube}</button><button class="bgear-btn" aria-label="Settings" title="Settings">${I.gear}</button></div></div></div><div class="bo"><section class="files"><div class="fbar"><label class="find">${I.find}<input type="search" aria-label="Find a file" placeholder="Find a file" autocomplete="off" spellcheck="false"></label><button class="fhide" aria-label="Hide project tree" title="Hide project tree">${I.side}</button><button class="ffold"></button></div><div class="tree"></div></section><section class="edit"><div class="btabs"></div><p class="bcrumb"></p><div class="review" hidden></div><p class="none bempty" hidden>No file open</p></section><section class="chat"><div class="btabs"></div><form><div class="queue" hidden></div><button type="button" class="bcmd" aria-label="Add to message" title="Add to message">${I.plus}</button><input aria-label="Message Bo" autocomplete="off" maxlength="200" placeholder="Type / for commands"><button type="submit" class="bsend" aria-label="Send" disabled>${I.enter}</button></form></section></div>`;

const bo = $('.bo', B);
const boTree = $('.tree', B);
const E = editor($('.edit', B));
const form = $('form', B);
const inp = $('form input', B);
const send = $('.bsend', B);
const findInput = $('.find input', B);

let hunks = [];
let reviewing = false;
let boLayout = 'both';
let showFiles = false;
let boTabs = [PAGE];
let fileHist = [PAGE];
let histPos = 0;
let boShut = new Set();

$('.edit', B).insertBefore(E.box, $('.review', B));
findInput.oninput = () => sync();

// ---- Bo: menus and dialogs
let menu = null;
let menuBy = null;
let card = null;
let cardBy = null;
let justShut = null;
const closeMenu = () => {
  menu?.remove();
  menuBy?.setAttribute?.('aria-expanded', 'false');
  menu = menuBy = null;
};
const closeCard = () => {
  card?.remove();
  cardBy?.setAttribute?.('aria-expanded', 'false');
  card = cardBy = null;
};
const closeBoOverlays = () => {
  closeMenu();
  closeCard();
  $('.bsheet', B)?.remove();
};

B.addEventListener(
  'pointerdown',
  (e) => {
    justShut = null;
    if (menu && !menu.contains(e.target)) {
      justShut = menuBy;
      closeMenu();
    }
    if (card && !card.contains(e.target) && !e.target.closest('.bmenu')) {
      justShut ||= cardBy;
      closeCard();
    }
  },
  true,
);

const place = (box, by, up) => {
  B.append(box);
  const b = B.getBoundingClientRect();
  const r = by.getBoundingClientRect ? by.getBoundingClientRect() : { left: by.x, bottom: by.y, top: by.y };
  box.style.left = `${Math.max(8, Math.min(r.left - b.left, b.width - box.offsetWidth - 8))}px`;
  const top = up ? r.top - b.top - box.offsetHeight - 6 : r.bottom - b.top + 6;
  box.style.top = `${Math.max(8, Math.min(top, b.height - box.offsetHeight - 8))}px`;
  by.setAttribute?.('aria-expanded', 'true');
};

// items: 'Heading' | 0 for a line | { t, sub, on, icon, danger, off, run }
const bmenu = (by, items, up) => {
  if (justShut === by) return;
  closeMenu();
  menu = el('div', 'bmenu');
  menu.setAttribute('role', 'menu');
  menuBy = by;
  items.forEach((i) => {
    if (!i) return menu.append(el('hr'));
    if (typeof i === 'string') return menu.append(el('p', '', i));
    const b = el('button', i.danger ? 'danger' : '', `${i.icon || ''}<span>${esc(i.t)}${i.sub ? `<small>${esc(i.sub)}</small>` : ''}</span>${i.on ? I.check : ''}`);
    b.setAttribute('role', 'menuitem');
    b.disabled = !!i.off;
    b.onclick = () => {
      closeMenu();
      i.run?.();
    };
    menu.append(b);
  });
  place(menu, by, up);
};

const bcard = (by, html, cls = '') => {
  if (justShut === by) return null;
  closeCard();
  closeMenu();
  card = el('div', `bcard ${cls}`, html);
  cardBy = by;
  place(card, by);
  $$('[data-shut]', card).forEach((b) => {
    b.onclick = closeCard;
  });
  return card;
};

const sheet = (label, cls, html) => {
  closeBoOverlays();
  const s = el('div', 'bsheet', `<div class="panel ${cls}" role="dialog" aria-label="${label}">${html}</div>`);
  s.onclick = (e) => {
    if (e.target === s) closeBoOverlays();
  };
  B.append(s);
  $$('[data-shut]', s).forEach((b) => {
    b.onclick = closeBoOverlays;
  });
  return s.firstChild;
};
const SHUT = `<button data-shut class="ib" aria-label="Close">${I.x}</button>`;

const pickFrom = (b, list, at, set) => {
  bmenu(b, list.map((o, i) => ({ t: o[0], sub: o[1], on: i === at, run: () => set(i) })));
};

// ---- Bo: layout, files, tabs
const layout = (l = boLayout, tree = l === 'both' ? showFiles : l === 'code') => {
  boLayout = l;
  showFiles = tree;
  bo.className = `bo ${l}${tree ? '' : ' nofiles'}`;
  $$('.layouts button', B).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.l === l)));
};
$$('.layouts button', B).forEach((b) => {
  b.onclick = () => {
    layout(b.dataset.l);
    sync();
  };
});
$('.fhide', B).onclick = () => {
  layout(boLayout, false);
  sync();
};
layout();

const allDirs = () => new Set([...listed(), ...[...folders].map((d) => `${d}/`)].flatMap((f) => f.split('/').slice(0, -1).map((_, i, a) => a.slice(0, i + 1).join('/'))));
$('.ffold', B).onclick = () => {
  const dirs = allDirs();
  const open = [...dirs].some((d) => !boShut.has(d));
  boShut.clear();
  if (open) dirs.forEach((d) => boShut.add(d));
  sync();
};

const openBoFile = (f, record = true) => {
  reviewing = false;
  if (boLayout === 'talk') layout('both');
  if (!boTabs.includes(f)) boTabs.push(f);
  E.open(f);
  if (record && fileHist[histPos] !== f) {
    fileHist = [...fileHist.slice(0, histPos + 1), f];
    histPos = fileHist.length - 1;
  }
  sync();
};
const boJump = (f, line) => {
  openBoFile(f);
  toLine(E, line);
};
const shutBoTab = (f) => {
  const i = boTabs.indexOf(f);
  boTabs = boTabs.filter((t) => t !== f);
  if (E.file === f) E.open(boTabs[Math.max(0, i - 1)] || '');
  sync();
};

const boOps = fileOps(boTree, openBoFile);
const boFileMenu = (e, p, isDir, by) => {
  const dir = isDir ? p : p.split('/').slice(0, -1).join('/');
  const at = isDir ? by : null;
  const items = [
    { t: 'New file', icon: I.file, run: () => boOps.file(dir, at) },
    { t: 'New folder', icon: I.addDir, run: () => boOps.folder(dir, at) },
  ];
  if (p) {
    items.push(0, { t: 'Rename', icon: I.pencil, off: keep(p) || isDir, run: () => boOps.rename(p, by) }, { t: 'Delete', icon: I.trash, danger: true, off: keep(p), run: () => boOps.remove(p) });
  }
  bmenu({ x: e.clientX, y: e.clientY }, items);
};

const review = (on) => {
  reviewing = on;
  if (on && boLayout === 'talk') layout('code', false);
  sync();
};

// ---- Bo: project, worktrees, commit and push
$('.bproject', B).onclick = (e) =>
  bmenu(e.currentTarget, [
    'Projects',
    { t: 'sandcurl', sub: '~/code', on: true },
    0,
    { t: 'Clone from GitHub', icon: I.down, run: () => open('https://github.com/sandcurl', '_blank', 'noreferrer') },
  ]);

let worktree = 'main';
const trees = { main: null };
const toTree = (name) => {
  if (name === worktree) return;
  trees[worktree] = { files, head, folders, hunks, toPush };
  const t = trees[name] || { files: { ...trees.main.head }, head: { ...trees.main.head }, folders: new Set(), hunks: [], toPush: 0 };
  ({ files, head, folders, hunks, toPush } = t);
  worktree = name;
  saved = { ...files };
  tabs = tabs.filter((f) => files[f.replace(/\.diff$/, '')] !== undefined);
  boTabs = boTabs.filter((f) => files[f] !== undefined);
  if (!tabs.includes(T.file)) T.file = tabs[0] || '';
  if (!boTabs.includes(E.file)) E.file = boTabs[0] || '';
  page = structuredClone(FIRST);
  read();
  reload();
};
$('.bbranch', B).onclick = (e) =>
  bmenu(e.currentTarget, [
    'Worktrees',
    ...Object.keys(trees).map((n) => ({ t: n, on: n === worktree, run: () => toTree(n) })),
    0,
    { t: 'New worktree', icon: I.plus, run: () => toTree(`worktree-${Object.keys(trees).length}`) },
  ]);

let toPush = 0;
let pushing = '';
const push = async () => {
  closeCard();
  pushing = 'Pushing';
  sync();
  await wait(1100);
  toPush = 0;
  pushing = 'Pushed';
  sync();
  await wait(1600);
  pushing = '';
  sync();
};
const commit = (list, thenPush) => {
  if (!list.length) return;
  list.forEach((f) => (head[f] = files[f]));
  if (list.includes(PAGE)) hunks = [];
  toPush++;
  reviewing = false;
  if (thenPush) push();
  else {
    closeCard();
    sync();
  }
  reload();
};
$('.count', B).onclick = (e) => {
  const by = e.currentTarget;
  const list = changedFiles();
  if (!list.length) {
    const c = toPush && bcard(by, `<div class="ctop"><b>1 commit on ${esc(worktree)}</b></div><button class="rbtn hi wide">${I.up}Push</button>`, 'commit');
    if (c) $('.rbtn', c).onclick = push;
    return;
  }
  const c = bcard(
    by,
    `<div class="ctop"><b>Changes</b><button class="all">Review all changes</button></div>${list
      .map((f) => {
        const [a, d] = counts(f);
        return `<label><input type="checkbox" checked value="${esc(f)}" aria-label="Include ${esc(base(f))}"><em class="${stateOf(f).toLowerCase()}">${stateOf(f)}</em>${fi(f)}<span>${esc(base(f))}</span><small><i class="g">+${a}</i> <i class="r">−${d}</i></small></label>`;
      })
      .join('')}<input class="field" aria-label="Commit message" placeholder="Commit message"><div class="cend"><button class="rbtn">Commit</button><button class="rbtn hi">Commit &amp; Push</button></div>`,
    'commit',
  );
  if (!c) return;
  const chosen = () => $$('[type=checkbox]:checked', c).map((i) => i.value);
  $('.all', c).onclick = () => {
    closeCard();
    review(true);
  };
  const [only, both] = $$('.cend .rbtn', c);
  only.onclick = () => commit(chosen(), false);
  both.onclick = () => commit(chosen(), true);
};

// ---- Bo: search
$('.bfind', B).onclick = () => openSearch();
function openSearch() {
  const p = sheet('Search', 'bsearch', `<header>${I.find}<input aria-label="Search" placeholder="Search files, code, sessions and commands" autocomplete="off" spellcheck="false"><button class="bsel"><span>Everything</span>${I.down}</button></header><div><div class="hits" role="listbox"></div><div class="peek"></div></div>`);
  const box = $('input', p);
  const scopeBtn = $('.bsel', p);
  const SCOPES = ['Everything', 'Files', 'Code', 'Sessions', 'Commands'];
  let scope = 0;
  let at = 0;
  const results = () => {
    const w = box.value.trim().toLowerCase();
    const has = (t) => t.toLowerCase().includes(w);
    const all = [];
    const changed = changedFiles();
    listed().filter((f) => (w ? has(f) : scope === 1 || !changed.length || changed.includes(f))).forEach((f) => all.push([1, w || !changed.length ? 'Files' : 'Agent changed', fi(f), base(f), f, f, 0, () => openBoFile(f)]));
    if (w) listed().forEach((f) => files[f].split('\n').forEach((l, i) => has(l) && all.push([2, 'In code', I.tune, l.trim(), `${base(f)}:${i + 1}`, f, i + 1, () => boJump(f, i + 1)])));
    sessions.filter((s) => has(s.title)).forEach((s) => all.push([3, w ? 'Sessions' : 'Recent sessions', I.chat, s.title, '', '', 0, () => toSession(s)]));
    [['New session', 'Start a fresh task in this project', () => newSession()], ['Review changes', `${changed.length} files changed`, () => review(true)]].filter((c) => has(c[0])).forEach(([t, d, f]) => all.push([4, 'Commands', I.prompt, t, d, '', 0, f]));
    return all.filter((r) => !scope || r[0] === scope).slice(0, 24);
  };
  const fill = () => {
    const R = results();
    at = Math.max(0, Math.min(at, R.length - 1));
    const list = $('.hits', p);
    list.innerHTML = R.map((r, i) => `${r[1] !== R[i - 1]?.[1] ? `<p>${r[1]}</p>` : ''}<button class="${i === at ? 'sel' : ''}">${r[2]}<span class="${r[0] === 2 ? 'mono' : ''}">${esc(r[3])}</span><small>${esc(r[4])}</small></button>`).join('') || `<p>No results for "${esc(box.value)}"</p>`;
    $$('button', list).forEach((b, i) => {
      b.onclick = () => {
        closeBoOverlays();
        R[i][7]();
      };
      b.onpointerenter = () => {
        if (at === i) return;
        $('.sel', list)?.classList.remove('sel');
        b.classList.add('sel');
        at = i;
        peek(R[i]);
      };
    });
    $('.sel', list)?.scrollIntoView({ block: 'nearest' });
    peek(R[at]);
  };
  const peek = (r) => {
    const f = r?.[5];
    $('.peek', p).innerHTML = f ? `<header>${fi(f)}<b>${esc(f)}</b></header><pre>${files[f].split('\n').map((l, i) => `<div class="${i + 1 === r[6] ? 'hit' : ''}"><i>${i + 1}</i>${tint(l) || ' '}</div>`).join('')}</pre>` : '';
    $('.peek .hit', p)?.scrollIntoView({ block: 'nearest' });
  };
  box.oninput = () => {
    at = 0;
    fill();
  };
  box.onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      $('.hits .sel', p)?.click();
    }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      at += e.key === 'ArrowDown' ? 1 : -1;
      fill();
    }
  };
  scopeBtn.onclick = () =>
    pickFrom(scopeBtn, SCOPES.map((s) => [s]), scope, (i) => {
      scope = i;
      $('span', scopeBtn).textContent = SCOPES[i];
      box.focus();
      fill();
    });
  fill();
  box.focus({ preventScroll: true });
}

// ---- Bo: terminal window
let bterm = null;
const terminal = () => {
  if (bterm) {
    bterm.remove();
    bterm = null;
    $('.bterm-btn', B).setAttribute('aria-pressed', 'false');
    return;
  }
  bterm = el('div', 'bterm', `<header><span>~/code/sandcurl</span><button class="ib" aria-label="Close terminal">${I.x}</button></header><div class="out" aria-live="polite"></div><label><span>sandcurl $</span><input aria-label="Terminal" autocomplete="off" autocapitalize="off" spellcheck="false"></label>`);
  $('.bterm-btn', B).setAttribute('aria-pressed', 'true');
  B.append(bterm);
  const out = $('.out', bterm);
  const line = $('input', bterm);
  const COMMANDS = {
    ls: () => [...new Set(listed().map((f) => f.split('/')[0]))].join('  '),
    'git status -s': () => changedFiles().map((f) => (stateOf(f) === 'A' ? `?? ${f}` : ` M ${f}`)).join('\n'),
    'git diff': () => changedFiles().map(diffText).join('\n'),
    'git branch': () => Object.keys(trees).map((t) => `${t === worktree ? '*' : ' '} ${t}`).join('\n'),
    'npm test': () => (bad.size ? [...bad].map(([l, m]) => `${PAGE}:${l + 1} - error: ${m}`).join('\n') : '\n ✓ src/page.ts (5 values)\n'),
    'npm run dev': () => `\n  VITE ready\n\n  ➜  Local:   ${location.origin}/\n`,
    help: () => Object.keys(COMMANDS).concat('cat <file>', 'clear').join('\n'),
  };
  line.onkeydown = (e) => {
    if (e.key !== 'Enter') return;
    const c = line.value.trim();
    line.value = '';
    if (c === 'clear') return out.replaceChildren();
    const cat = c.match(/^cat (\S+)$/)?.[1];
    const text = !c ? '' : cat ? files[cat] ?? `cat: ${cat}: No such file or directory` : Object.hasOwn(COMMANDS, c) ? COMMANDS[c]() : `command not found: ${c}. Type help for a list.`;
    out.append(el('div', '', esc(`$ ${c}${text && `\n${text}`}`)));
    bterm.scrollTop = 1e6;
    out.scrollTop = 1e6;
  };
  const bar = $('header', bterm);
  bar.onpointerdown = (e) => {
    if (e.target.closest('button')) return;
    bar.setPointerCapture(e.pointerId);
    const x = e.clientX - bterm.offsetLeft;
    const y = e.clientY - bterm.offsetTop;
    bar.onpointermove = (m) => {
      bterm.style.left = `${Math.max(0, Math.min(B.clientWidth - 80, m.clientX - x))}px`;
      bterm.style.top = `${Math.max(0, Math.min(B.clientHeight - 40, m.clientY - y))}px`;
    };
    bar.onpointerup = bar.onpointercancel = () => (bar.onpointermove = null);
  };
  $('button', bar).onclick = terminal;
  bterm.onclick = () => String(getSelection()) || line.focus({ preventScroll: true });
  line.focus({ preventScroll: true });
};
$('.bterm-btn', B).onclick = terminal;

// ---- Bo: agents and skills. The skills work in the chat: type / to use one.
const MODELS = ['Auto', 'DeepSeek V4.1 Flash Free', 'Claude Opus 5.5', 'Claude Sonnet 5.5', 'Claude Haiku 5.5', 'GPT-5', 'Local · qwen3-coder'].map((m) => [m]);
const REASONING = ['Auto', 'Low', 'Medium', 'High', 'Max'].map((m) => [m]);
const AGENTS = [
  ['Auto', 'Picks what the task needs'],
  ['Build', 'Writes code and runs commands'],
  ['Plan', 'Reads and plans, never edits'],
  ['Review', 'Reviews the diff and comments'],
];
const PERMISSIONS = [
  ['Ask first', 'Asks before every edit or command'],
  ['Auto-edit', 'Edits files, asks before commands'],
  ['Full access', 'Never asks'],
];
const defaults = { model: 0, reasoning: 0, agent: 0, permissions: 1 };

let kit = [
  { kind: 'agent', name: 'reviewer', when: 'Reviews diffs the way the team does', text: 'Review like the team does: bugs first, then naming.\nQuote the line for every comment.\nNever block on style alone.', on: true },
  { kind: 'agent', name: 'tester', when: 'Writes the tests and runs them', text: 'Every change needs a test.', on: true },
  { kind: 'skill', name: 'dark', when: 'Use when the page should be dark', text: 'make it dark', on: true },
  { kind: 'skill', name: 'light', when: 'Use when the page should be light', text: 'make it light', on: true },
  { kind: 'skill', name: 'bo-first', when: 'Use when Bo should lead the list', text: 'put Bo first', on: true },
  { kind: 'skill', name: 'bigger', when: 'Use when the headline is too small', text: 'make the headline bigger', on: true },
  { kind: 'skill', name: 'reset', when: 'Use to put the page back', text: 'reset the page', on: true },
];

function agentsDialog(now = kit[0]) {
  const p = sheet('Agents and skills', 'bkit', `<aside><header><b>Agents and skills</b></header><label class="find">${I.find}<input aria-label="Search agents and skills" placeholder="Search" autocomplete="off"></label><div class="klist"></div></aside><div class="kform"></div>`);
  const find = $('.find input', p);
  let draft = null;

  const list = () => {
    const w = find.value.toLowerCase();
    $('.klist', p).innerHTML = ['agent', 'skill']
      .map((k) => {
        const mine = kit.filter((i) => i.kind === k && i.name.toLowerCase().includes(w));
        return `<p>${k === 'agent' ? 'Agents' : 'Skills'}<button class="ib" data-new="${k}" aria-label="New ${k}">${I.plus}</button></p>${mine.map((i) => `<button data-i="${kit.indexOf(i)}" class="${i === now ? 'sel' : ''}${i.on ? '' : ' offed'}">${k === 'agent' ? I.cube : I.spark}<span>${esc(i.name)}<small>${esc(i.when)}</small></span></button>`).join('') || '<small class="no">Nothing matches</small>'}`;
      })
      .join('');
    $$('[data-i]', p).forEach((b) => {
      b.onclick = () => {
        draft = null;
        now = kit[b.dataset.i];
        list();
        edit();
      };
    });
    $$('[data-new]', p).forEach((b) => {
      b.onclick = () => {
        now = null;
        draft = { kind: b.dataset.new, name: '', when: '', text: '', on: true };
        list();
        edit();
        $('.kform input', p).focus();
      };
    });
  };

  const taken = (v) => kit.some((k) => k.name === v);
  const edit = () => {
    const i = draft || now;
    const F = $('.kform', p);
    if (!i) {
      F.innerHTML = `<header><i></i>${SHUT}</header><p class="none">Pick an agent or skill, or make a new one.</p>`;
      $('[data-shut]', F).onclick = closeBoOverlays;
      return;
    }
    F.innerHTML = `<header>${i.kind === 'agent' ? I.cube : I.spark}<b>${esc(i.name) || `New ${i.kind}`}</b><i class="saved"></i>${draft ? `<button class="rbtn drop">Discard</button><button class="rbtn hi make" disabled>Create ${i.kind}</button>` : `<button class="toggle" role="switch" aria-checked="${i.on}" aria-label="Use ${esc(i.name)}"></button><button class="ib del" aria-label="Delete ${esc(i.name)}" title="Delete">${I.trash}</button>`}${SHUT}</header><div><b>General</b><small>What it is called and when it gets picked</small><div class="two"><label>Name<input class="field" name="name" value="${esc(i.name)}"><small>You call it with /${esc(i.name) || 'name'}</small></label><label>When to use<input class="field" name="when" value="${esc(i.when)}"><small>Requests are matched against this line</small></label></div></div><div><b>Instructions</b><small>What the ${i.kind} should do. Sent at the start of every run</small><textarea class="field" name="text" aria-label="Instructions" rows="7">${esc(i.text)}</textarea></div>`;
    $('[data-shut]', F).onclick = closeBoOverlays;
    $$('.field', F).forEach((f) => {
      f.oninput = () => {
        const v = f.name === 'name' ? f.value.trim().replace(/\s+/g, '-') : f.value;
        if (f.name === 'name' && !draft && (!v || kit.some((k) => k !== i && k.name === v))) return;
        i[f.name] = v;
        if (f.name === 'name') {
          $('header b', F).textContent = v || `New ${i.kind}`;
          $('small', f.parentNode).textContent = draft && taken(v) ? `/${v} already exists` : `You call it with /${v || 'name'}`;
          if (draft) $('.make', F).disabled = !v || taken(v);
        }
        if (draft) return;
        $('.saved', F).innerHTML = `${I.check}Saved`;
        list();
      };
    });
    if (draft) {
      $('.drop', F).onclick = () => {
        draft = null;
        now = kit[0];
        list();
        edit();
      };
      $('.make', F).onclick = () => {
        kit.push(draft);
        now = draft;
        draft = null;
        list();
        edit();
      };
    } else {
      $('.toggle', F).onclick = () => {
        i.on = !i.on;
        $('.toggle', F).setAttribute('aria-checked', String(i.on));
        list();
      };
      $('.del', F).onclick = () => {
        kit = kit.filter((k) => k !== i);
        now = kit[0];
        list();
        edit();
      };
    }
  };
  find.oninput = list;
  list();
  edit();
}
$('.bcube-btn', B).onclick = () => agentsDialog();

// ---- Bo: settings
const look = { size: 13, numbers: true };
const segments = (list, at, cls) => `<div class="seg ${cls}">${list.map((t, i) => `<button aria-pressed="${i === at}">${t}</button>`).join('')}</div>`;
function settingsDialog(at = 'Appearance') {
  const PARTS = {
    Appearance: ['How the app looks on this computer', [['Code font size', 'Editor and diffs'], ['Show line numbers', 'In the editor']]],
    Models: ['New sessions start with this', [['Default model', ''], ['Default reasoning', '']]],
    'Agents and permissions': ['New sessions start with this', [['Default agent', ''], ['Permissions', '']]],
  };
  const p = sheet('Settings', 'bkit bset', `<aside><header><b>Settings</b></header><div class="klist">${Object.keys(PARTS).map((k) => `<button class="${k === at ? 'sel' : ''}" data-p="${k}"><span>${k}</span></button>`).join('')}</div></aside><div class="kform"><header><b>${at}</b><i></i>${SHUT}</header><div><small>${PARTS[at][0]}</small>${PARTS[at][1].map(([t, d]) => `<div class="srow"><span>${t}${d && `<small>${d}</small>`}</span></div>`).join('')}</div></div>`);
  $$('[data-p]', p).forEach((b) => {
    b.onclick = () => settingsDialog(b.dataset.p);
  });
  const [one, two] = $$('.srow', p);
  if (at === 'Appearance') {
    const sizes = [12, 13, 14, 15];
    one.insertAdjacentHTML('beforeend', segments(sizes.map((s) => `${s}px`), sizes.indexOf(look.size), ''));
    two.insertAdjacentHTML('beforeend', `<button class="toggle" role="switch" aria-checked="${look.numbers}" aria-label="Show line numbers"></button>`);
    $$('.seg button', one).forEach((b, i) => {
      b.onclick = () => {
        look.size = sizes[i];
        B.style.setProperty('--code', `${sizes[i]}px`);
        settingsDialog(at);
      };
    });
    $('.toggle', two).onclick = () => {
      look.numbers = !look.numbers;
      E.box.classList.toggle('nonum', !look.numbers);
      settingsDialog(at);
    };
    return;
  }
  const bind = (r, key, list) => {
    r.insertAdjacentHTML('beforeend', `<button class="bsel"><span>${list[defaults[key]][0]}</span>${I.down}</button>`);
    $('.bsel', r).onclick = (e) =>
      pickFrom(e.currentTarget, list, defaults[key], (i) => {
        defaults[key] = i;
        settingsDialog(at);
      });
  };
  if (at === 'Models') {
    bind(one, 'model', MODELS);
    bind(two, 'reasoning', REASONING);
  } else {
    bind(one, 'agent', AGENTS);
    bind(two, 'permissions', PERMISSIONS);
  }
}
$('.bgear-btn', B).onclick = () => settingsDialog();

// ---- Bo: sessions
let sid = 0;
const session = () => {
  const s = { id: ++sid, title: 'New session', mood: 'rest', busy: false, ticket: 0, queue: [], cost: 0, options: { ...defaults }, log: el('div', 'log', '<div class="hello"><svg aria-hidden="true"></svg><b>What should we work on?</b><span>sandcurl</span></div>') };
  s.log.setAttribute('aria-live', 'polite');
  s.eyes = face($('.hello svg', s.log));
  return s;
};
let sessions = [session()];
let active = sessions[0];

const chatTabs = $('.chat .btabs', B);
const fresh = () => sessions.length === 1 && !!$('.hello', active.log);
const renderChat = () => {
  const at = $('.tabrow', chatTabs)?.scrollLeft || 0;
  chatTabs.innerHTML = `<div class="tabrow">${sessions.map((s) => `<span class="${s === active ? 'sel' : ''}"><button title="Double-click to rename"><svg class="face" aria-hidden="true"></svg><b>${esc(s.title)}</b></button>${fresh() ? '' : `<button class="x" aria-label="Close ${esc(s.title)}">${I.x}</button>`}</span>`).join('')}</div><div class="r"><button class="new" aria-label="New session" title="New session">${I.plus}</button><s></s><button class="btune" aria-label="Session options" title="Session options">${I.tune}</button><button class="bmore" aria-label="More" title="More">${I.dots}</button></div>`;
  $$('.tabrow > span', chatTabs).forEach((t, i) => {
    const s = sessions[i];
    const [open, x] = $$('button', t);
    s.tab = face($('svg', t), s.mood);
    open.onclick = () => s !== active && toSession(s);
    open.ondblclick = () => rename(s);
    if (x) x.onclick = () => shutSession(s);
  });
  $('.tabrow', chatTabs).scrollLeft = at;
  strip($('.tabrow', chatTabs));
  $('.new', chatTabs).onclick = newSession;
  $('.btune', chatTabs).onclick = (e) => sessionCard(e.currentTarget);
  $('.bmore', chatTabs).onclick = (e) =>
    bmenu(e.currentTarget, [
      { t: 'Rename', icon: I.pencil, run: () => rename(active) },
      { t: 'Export transcript', icon: I.up, run: () => exportChat(active) },
      ...(fresh() ? [] : [{ t: 'Archive', icon: I.cube, run: () => shutSession(active) }]),
    ]);
  const was = $('.chat > .log', B);
  if (was !== active.log) {
    was?.remove();
    form.before(active.log);
    // Eyes stop drawing while their session is out of view
    [active.eyes, active.turn].forEach((f) => f?.svg.isConnected && !faces.includes(f) && faces.push(f));
    active.log.scrollTop = 1e6;
  }
  paintSend();
};

const setMood = (s, m) => {
  s.mood = m;
  s.tab?.set(m);
  if (s === active && tool === 'bo') eye.set(m);
};
const paintSend = () => {
  const text = inp.value.trim();
  const stop = active.busy && !text;
  send.innerHTML = stop ? '<i class="stop"></i>' : I.enter;
  send.setAttribute('aria-label', stop ? 'Stop' : active.busy ? 'Queue' : 'Send');
  send.title = send.getAttribute('aria-label');
  send.disabled = !text && !active.busy;
  inp.placeholder = $('.me', active.log) ? 'Reply' : 'Type / for commands';
  const Q = $('.queue', B);
  Q.hidden = !active.queue.length;
  Q.innerHTML = active.queue.map((t, i) => `<span>Queued: ${esc(t)}<button type="button" class="ib" data-q="${i}" aria-label="Remove">${I.x}</button></span>`).join('');
  $$('[data-q]', Q).forEach((b) => {
    b.onclick = () => {
      active.queue.splice(b.dataset.q, 1);
      paintSend();
    };
  });
};

const toSession = (s) => {
  active = s;
  if (boLayout === 'code') layout('both');
  renderChat();
  if (tool === 'bo') eye.set(s.mood);
};
function newSession() {
  const s = session();
  sessions.push(s);
  toSession(s);
  if (tool === 'bo' && !touch) inp.focus({ preventScroll: true });
}
const shutSession = (s) => {
  s.ticket++;
  s.queue = [];
  const i = sessions.indexOf(s);
  sessions = sessions.filter((o) => o !== s);
  if (!sessions.length) sessions = [session()];
  toSession(s === active ? sessions[Math.max(0, i - 1)] : active);
};
const rename = (s) => {
  const b = $$('.tabrow > span', chatTabs)[sessions.indexOf(s)];
  const i = el('input', 'rename');
  i.value = s.title;
  i.setAttribute('aria-label', 'Session name');
  b.firstChild.replaceWith(i);
  const end = (ok) => {
    if (!i.isConnected) return;
    if (ok && i.value.trim()) s.title = i.value.trim();
    renderChat();
  };
  i.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter') end(true);
    if (e.key === 'Escape') end(false);
  };
  i.onblur = () => end(true);
  i.focus();
  i.select();
};
const exportChat = (s) => {
  const text = $$('.me, .ans > p:not(.step)', s.log).map((p) => (p.classList.contains('me') ? `**You:** ${p.textContent}` : p.textContent)).join('\n\n');
  const a = el('a');
  a.href = URL.createObjectURL(new Blob([`# ${s.title}\n\n${text}\n`], { type: 'text/markdown' }));
  a.download = `${s.title.replace(/[^\w-]+/g, '-')}.md`;
  a.click();
  URL.revokeObjectURL(a.href);
};

function sessionCard(by) {
  const c = bcard(by, `<header><b>Session</b>${SHUT}</header><div class="srows"></div><footer><span>Context ${(1.2 + active.cost * 20).toFixed(1)}%</span><progress max="100" value="${1.2 + active.cost * 20}"></progress><span>$${active.cost.toFixed(2)} of $50</span></footer>`, 'bsession');
  if (!c) return;
  const o = active.options;
  const paint = () => {
    const R = $('.srows', c);
    R.innerHTML = [['Model', 'model', MODELS], ['Reasoning', 'reasoning', REASONING], ['Agent', 'agent', AGENTS], ['Permissions', 'permissions', PERMISSIONS]]
      .map(([t, k, L]) => `<div><span>${t}</span>${k === 'agent' ? segments(L.map((a) => a[0]), o[k], 'agents') : `<button class="bsel" data-k="${k}"><span>${L[o[k]][0]}</span>${I.down}</button>`}</div>`)
      .join('');
    $$('.agents button', R).forEach((b, i) => {
      b.title = AGENTS[i][1];
      b.onclick = () => {
        o.agent = i;
        paint();
      };
    });
    $$('[data-k]', R).forEach((b) => {
      const k = b.dataset.k;
      b.onclick = () =>
        pickFrom(b, { model: MODELS, reasoning: REASONING, permissions: PERMISSIONS }[k], o[k], (i) => {
          o[k] = i;
          paint();
        });
    });
  };
  paint();
}

// ---- Bo: composer
const put = (t) => {
  inp.value = `${inp.value}${inp.value && !/\s$/.test(inp.value) ? ' ' : ''}${t}`;
  inp.focus({ preventScroll: true });
  paintSend();
};
const skillMenu = () => {
  const w = inp.value.slice(1).toLowerCase();
  const hits = kit.filter((k) => k.on && k.kind === 'skill' && k.name.includes(w));
  if (!inp.value.startsWith('/') || /\s/.test(inp.value) || !hits.length) return closeMenu();
  closeMenu();
  bmenu(
    form,
    ['Skills', ...hits.map((k) => ({
      t: `/${k.name}`,
      sub: k.when,
      icon: I.spark,
      run: () => {
        inp.value = `/${k.name} `;
        inp.focus({ preventScroll: true });
        paintSend();
      },
    }))],
    true,
  );
};
$('.bcmd', B).onclick = (e) => {
  const by = e.currentTarget;
  bmenu(
    by,
    [
      'Add to message',
      { t: 'Files or folders', icon: I.file, run: () => bmenu(by, ['Files', ...listed().map((f) => ({ t: f, icon: fi(f), run: () => put(`@${f} `) }))], true) },
      {
        t: 'Skill',
        icon: I.spark,
        run: () => {
          inp.value = '/';
          inp.focus({ preventScroll: true });
          skillMenu();
          paintSend();
        },
      },
    ],
    true,
  );
};
inp.oninput = () => {
  skillMenu();
  paintSend();
};
inp.onkeydown = (e) => {
  if (e.key === 'Enter' && menu && /^\/\S*$/.test(inp.value) && !kit.some((k) => `/${k.name}` === inp.value)) {
    e.preventDefault();
    $('button', menu)?.click();
  }
};
form.onsubmit = (e) => {
  e.preventDefault();
  closeMenu();
  const m = inp.value.trim();
  inp.value = '';
  if (!m && active.busy) active.halt();
  else if (m && active.busy) active.queue.push(m);
  else if (m) ask(active, m);
  paintSend();
};

const hex = (c) => {
  const x = document.createElement('canvas').getContext('2d');
  x.fillStyle = c;
  x.fillRect(0, 0, 1, 1);
  return [...x.getImageData(0, 0, 1, 1).data];
};
const ink = (c) => {
  const [r, g, b] = hex(c).map((v) => (v / 255) ** 2.2);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.18 ? '#111111' : '#ffffff';
};

function understand(m) {
  const s = m.toLowerCase().trim();
  let x;
  if (/\b(reset|put it back|start over|restore)\b/.test(s)) {
    return ['Put the page back the way it started.', { ...FIRST }];
  }
  if ((x = m.match(/(?:headline|title|say|call it)\s*(?:to say|to|say|:)?\s*[“"'](.+?)[”"']?$/i)) || (x = m.match(/^say\s+(.+)$/i))) {
    return ['I changed the headline.', { title: x[1].trim() }];
  }
  if ((x = s.match(/\b(hide|remove)\b.*\b(tie|polypary|bo)\b/))) {
    const o = page.order.filter((i) => i !== x[2]);
    if (o.length) return [`Hid ${x[2] === 'polypary' ? 'Polypary' : x[2] === 'bo' ? 'Bo' : 'tie'}.`, { order: o }];
  }
  if ((x = s.match(/\bshow\b.*\b(tie|polypary|bo)\b/))) {
    if (!page.order.includes(x[1])) {
      return [`Added ${x[1] === 'polypary' ? 'Polypary' : x[1] === 'bo' ? 'Bo' : 'tie'} back.`, { order: [...page.order, x[1]] }];
    }
  }
  if ((x = s.match(/(tie|polypary|bo|yourself)\b.*\b(first|top|last|bottom)/))) {
    const id = x[1] === 'yourself' ? 'bo' : x[1];
    const end = /last|bottom/.test(x[2]);
    const o = page.order.filter((i) => i !== id);
    return [
      id === 'bo' && !end
        ? 'I moved myself to the top.'
        : `${id === 'polypary' ? 'Polypary' : id === 'bo' ? 'Bo' : 'tie'} is now ${end ? 'last' : 'first'}.`,
      { order: end ? [...o, id] : [id, ...o] },
    ];
  }
  if (/\b(bigger|larger|huge|louder)\b/.test(s)) return ['The headline is bigger.', { size: Math.min(96, Math.round(page.size * 1.4)) }];
  if (/\b(smaller|quieter|tiny)\b/.test(s)) return ['The headline is smaller.', { size: Math.max(14, Math.round(page.size * 0.75)) }];
  if (/\bdark\b/.test(s)) return ['The page is dark now.', { background: '#141414', text: '#ececec' }];
  if (/\blight\b/.test(s)) return ['The page is light again.', { background: '#ffffff', text: '#111111' }];

  x =
    s.match(/#[0-9a-f]{6}\b|#[0-9a-f]{3}\b/)?.[0] ||
    s
      .split(/[^a-z]+/)
      .find((w) => w.length > 2 && !['inherit', 'initial', 'unset', 'revert', 'transparent', 'canvas', 'field', 'mark', 'menu', 'window', 'highlight', 'text', 'font'].includes(w) && color(w));
  if (x) {
    if (/\b(text|font|foreground)\b/.test(s)) {
      return [`The text is ${x}.`, { text: x }];
    }
    return [`The background is ${x}, with text you can read on it.`, { background: x, text: ink(x) }];
  }
}

const lines = (a, b, t = tint) => `<div class="r" data-s="−">${t(a)}</div><div class="g" data-s="+">${t(b)}</div>`;
const lineOf = (k, v) => `${k}: ${k === 'order' ? `[${v.map(q).join(', ')}]` : q(v)},`;

async function say(s, p, t) {
  const mine = s.ticket;
  const w = t.split(' ');
  for (let i = calm ? w.length : 1; i <= w.length; i++) {
    if (mine !== s.ticket) return;
    p.textContent = w.slice(0, i).join(' ');
    s.log.scrollTop = 1e6;
    await wait(38);
  }
}

const plain = { background: 'background', text: 'text color', size: 'headline size', title: 'headline', order: 'order' };

async function ask(s, m) {
  const mine = ++s.ticket;
  const live = () => mine === s.ticket;
  s.busy = true;
  $('.hello', s.log)?.remove();
  if (s.title === 'New session') s.title = m.length > 24 ? `${m.slice(0, 22)}…` : m;
  s.log.append(el('p', 'me', esc(m)));
  const a = el('div', 'ans', '<svg aria-hidden="true"></svg><p class="step">Working... 0s</p>');
  s.log.append(a);
  s.turn = face($('svg', a), 'working');
  const mood = (x) => {
    s.turn.set(x);
    setMood(s, x);
  };
  mood('working');
  renderChat();
  s.log.scrollTop = 1e6;

  const add = (c, h) => {
    const e = el(c === 'nest' ? 'div' : 'p', c, h);
    a.append(e);
    s.log.scrollTop = 1e6;
    return e;
  };
  const w = $('.step', a);
  const t0 = Date.now();
  const tick = setInterval(() => {
    w.textContent = `Working... ${Math.floor((Date.now() - t0) / 1000)}s`;
  }, 250);

  const end = async (x) => {
    s.busy = false;
    s.cost += 0.02;
    mood(x);
    if (s === active) paintSend();
    const next = s.queue.shift();
    if (next) return ask(s, next);
    await wait(2200);
    if (live() && !s.busy) setMood(s, 'rest');
  };
  s.halt = () => {
    clearInterval(tick);
    s.ticket++;
    w.remove();
    $('.allow', a)?.remove();
    add('step', 'Stopped');
    end('stopped');
  };

  await wait(1300);
  clearInterval(tick);
  if (!live()) return;
  w.remove();

  const call = m.match(/^\/([\w-]+)\s*(.*)$/s);
  const skill = call && kit.find((k) => k.name === call[1] && k.on);
  if (skill) add('step', `${I.spark}Used ${esc(skill.name)}`);
  const hit = understand((skill ? `${skill.text} ${call[2]}` : m).replace(/@\S+\s*/g, ''));

  if (!hit) {
    await say(s, add(''), 'This is a copy of Bo, so I only know a few things: colors, bigger or smaller, the order, and the headline. Try “put Bo first” or “say Hello”.');
    return live() && end('stopped');
  }
  const ch = Object.keys(hit[1]).filter((k) => q(page[k]) !== q(hit[1][k]));
  if (!ch.length) {
    await say(s, add(''), 'It’s already like that.');
    return live() && end('done');
  }
  add('step', `${I.check}Read the code · 1 file`);
  await wait(420);
  if (!live()) return;

  const what = ch.map((k) => plain[k]).join(' and ');
  if (AGENTS[s.options.agent][0] === 'Plan' || AGENTS[s.options.agent][0] === 'Review') {
    await say(s, add(''), `I would change the ${what} in ${PAGE}. The ${AGENTS[s.options.agent][0]} agent never edits, so the page is as it was.`);
    return live() && end('done');
  }
  if (!s.options.permissions) {
    mood('asking');
    const n = add('nest allow', '');
    n.innerHTML = `<p>Edit <code>${PAGE}</code>?<button class="rbtn">Deny</button><button class="rbtn hi">Allow</button></p>`;
    const yes = await new Promise((r) => {
      const [no, ok] = $$('button', n);
      no.onclick = () => r(false);
      ok.onclick = () => r(true);
      s.log.scrollTop = 1e6;
    });
    if (!live()) return;
    n.remove();
    mood('working');
    if (!yes) {
      await say(s, add(''), 'Okay, I left the page as it was.');
      return live() && end('stopped');
    }
  }

  const was = { ...page };
  Object.assign(page, hit[1]);
  ch.forEach((k) => {
    const h = hunks.find((o) => o.key === k && !o.answer);
    if (h) h.after = page[k];
    else hunks.push({ key: k, before: was[k], after: page[k] });
  });
  hunks = hunks.filter((h) => q(h.before) !== q(h.after));
  write();
  const fold = add('step', `<button aria-expanded="true">${I.down}Edited 1 file <small>+${ch.length} −${ch.length}</small></button>`);
  const n = add('nest', `<p>Edit <code>${PAGE}</code><button>Review diff ›</button></p><div class="diff">${ch.map((k) => lines(lineOf(k, was[k]), lineOf(k, page[k]))).join('')}</div>`);
  $('button', fold).onclick = (e) => {
    n.hidden = !n.hidden;
    e.currentTarget.setAttribute('aria-expanded', String(!n.hidden));
    $('.ic', fold).outerHTML = n.hidden ? I.right : I.down;
  };
  $('button', n).onclick = () => review(true);
  await wait(350);
  if (!live()) return;
  await say(s, add(''), hit[0]);
  if (live()) end('done');
}

// ---- Bo: review
const answer = (list, a) => {
  [...list].reverse().forEach((h) => {
    h.answer = a;
    if (a === 'undo') page[h.key] = h.before;
  });
  a === 'undo' ? write() : sync();
};

const renderReview = () => {
  const R = $('.review', B);
  R.hidden = !reviewing;
  if (!reviewing) return;
  const byHand = changedFiles().filter((f) => f !== PAGE || !hunks.length);
  if (!hunks.length && !byHand.length) {
    R.innerHTML = '<p class="none">Nothing to review</p>';
    return;
  }
  const left = hunks.filter((h) => !h.answer);
  const btn = (act, label, cls = '') => `<button class="rbtn ${cls}" data-act="${act}">${act === 'undo' ? I.undo : I.check}${label}</button>`;
  R.innerHTML = '';
  if (hunks.length) {
    R.innerHTML = `<div class="rbar"><b>This session</b>1 file +${hunks.length} −${hunks.length}<span>${left.length ? `${left.length} of ${hunks.length} to review` : 'All reviewed'}</span>${left.length ? `<div class="r">${btn('undo', 'Undo all')}${btn('keep', 'Keep all', 'hi')}</div>` : ''}</div><div class="file"><div class="rbar">${I.ts}${PAGE}</div></div>`;
    $$('[data-act]', R).forEach((b) => {
      b.onclick = () => answer(left, b.dataset.act);
    });
    hunks.forEach((h) => {
      const at = files[PAGE].split('\n').findIndex((l) => l.trimStart().startsWith(`${h.key}:`)) + 1;
      const b = el('div', 'rbar', `Line ${at}<div class="r">${h.answer ? `<span>${h.answer === 'keep' ? 'Kept' : 'Undone, file restored'}</span>` : btn('undo', 'Undo') + btn('keep', 'Keep')}</div>`);
      $$('[data-act]', b).forEach((k) => {
        k.onclick = () => answer([h], k.dataset.act);
      });
      $('.file', R).append(b);
      if (!h.answer) $('.file', R).append(el('div', 'diff', lines(`  ${lineOf(h.key, h.before)}`, `  ${lineOf(h.key, h.after)}`)));
    });
  }
  byHand.forEach((f) => {
    const [a, d] = counts(f);
    const c = el('div', 'file', `<div class="rbar">${fi(f)}${esc(f)} +${a} −${d}<div class="r">${btn('undo', 'Undo file')}</div></div><div class="diff">${changes(f).filter((l) => l[0] !== ' ').map(([s, t]) => `<div class="${s === '+' ? 'g' : 'r'}" data-s="${s === '+' ? '+' : '−'}">${tint(t) || ' '}</div>`).join('')}</div>`);
    $('[data-act]', c).onclick = () => {
      if (head[f] === undefined) return boOps.remove(f);
      files[f] = head[f];
      if (f === PAGE) {
        page = structuredClone(FIRST);
        read();
      }
      reload();
    };
    R.append(c);
  });
};

function sync() {
  tree(tieTree, T, { pick: show, shut: tieShut, hidden: show2.hidden, ignored: show2.ignored, menu: tieFileMenu });
  tree(boTree, E, { pick: openBoFile, filter: findInput.value, shut: boShut, menu: boFileMenu, marks: true });

  const n = bad.size;
  const changed = changedFiles().length;

  // tie
  $('.ttabs', W).replaceChildren(
    ...tabs.map((f) => {
      const star = files[f] !== undefined && files[f] !== saved[f] ? '*' : '';
      const s = el('span', f === T.file ? 'sel' : '', `<button>${fi(f.replace(/\.diff$/, ''))}${esc(base(f))}${star}</button><button class="x" aria-label="Close ${esc(base(f))}">×</button>`);
      $('button', s).onclick = () => show(f);
      $('.x', s).onclick = () => shutTab(f);
      return s;
    }),
  );
  strip($('.ttabs', W));
  const isMd = T.file.endsWith('.md');
  const preview = isMd && mdPreview;
  $('.tview', W).hidden = !isMd;
  $$('.tview button', W).forEach((b, i) => b.setAttribute('aria-pressed', String(!!i === preview)));
  T.box.hidden = preview || !T.file;
  mdView.hidden = !preview && !!T.file;
  mdView.innerHTML = T.file ? markdown(files[T.file] ?? '') : '<p class="empty">Nothing here</p>';
  crumbs();
  drawMap();
  $('.where', W).innerHTML = noteText || (T.file && `${fi(T.file)}<span>${esc(T.file.slice(0, T.file.length - base(T.file).length))}<b>${esc(base(T.file))}</b></span>${n && T.file === PAGE ? `<span class="err">⊗ ${n}</span>` : ''}`);
  $('.git', W).innerHTML = `${I.branch}${esc(worktree)}${changed ? ` › ${changed} changed file${changed > 1 ? 's' : ''}` : ''}${/\.ts$/.test(T.file) ? '<span class="lsp">· typescript-language-server</span><i></i>' : ''}`;

  // Bo
  $('.bbranch b', B).textContent = worktree;
  const count = $('.count', B);
  count.innerHTML = pushing ? `${pushing === 'Pushed' ? I.check : I.up}${pushing}` : changed ? `${changed} change${changed > 1 ? 's' : ''}` : toPush ? `${I.up}${toPush} to push` : `${I.check}Clean`;
  count.disabled = !!pushing || (!changed && !toPush);
  const dirs = allDirs();
  const folded = [...dirs].every((d) => boShut.has(d));
  const ff = $('.ffold', B);
  ff.innerHTML = folded ? I.unfold : I.fold;
  ff.title = folded ? 'Expand all' : 'Collapse all';
  ff.setAttribute('aria-label', ff.title);

  const t = $('.edit .btabs', B);
  const scrolled = $('.tabrow', t)?.scrollLeft || 0;
  t.innerHTML = `<div class="nav">${showFiles ? '' : `<button class="fshow" aria-label="Show project tree" title="Show project tree">${I.side}</button>`}<button class="bback" ${histPos <= 0 ? 'disabled' : ''} aria-label="Back">${I.back}</button><button class="bfwd" ${histPos >= fileHist.length - 1 ? 'disabled' : ''} aria-label="Forward">${I.fwd}</button></div><div class="tabrow">${boTabs.map((f) => `<span class="${!reviewing && f === E.file ? 'sel' : ''}" data-t="${esc(f)}"><button>${fi(f)}${esc(base(f))}</button><button class="x" aria-label="Close ${esc(base(f))}">${I.x}</button></span>`).join('')}${reviewing ? `<span class="sel"><button>${I.diff}Changes</button><button class="x rx" aria-label="Close Changes">${I.x}</button></span>` : ''}</div>`;
  $('.tabrow', t).scrollLeft = scrolled;
  strip($('.tabrow', t));
  if (!showFiles) {
    $('.fshow', t).onclick = () => {
      layout(boLayout, true);
      sync();
    };
  }
  const step = (d) => () => {
    histPos += d;
    openBoFile(fileHist[histPos], false);
  };
  $('.bback', t).onclick = step(-1);
  $('.bfwd', t).onclick = step(1);
  $$('[data-t]', t).forEach((s) => {
    $('button', s).onclick = () => openBoFile(s.dataset.t);
    $('.x', s).onclick = () => shutBoTab(s.dataset.t);
  });
  if (reviewing) $('.rx', t).onclick = () => review(false);

  $('.bcrumb', B).innerHTML = [I.folder + 'sandcurl', ...E.file.split('/').slice(0, -1).map((d) => I.folder + esc(d)), `${fi(E.file)}<b>${esc(base(E.file))}</b>`].join('<i>›</i>');
  $('.bcrumb', B).hidden = E.box.hidden = reviewing || !E.file;
  $('.bempty', B).hidden = reviewing || !!E.file;
  renderReview();
}

// ---- Window transitions, history routing, and shortcuts
const TITLES = {
  '': 'Sandcurl: open source developer tools',
  tie: 'tie — Sandcurl',
  polypary: 'Polypary — Sandcurl',
  bo: 'Bo — Sandcurl',
};

const routeTool = () => {
  const seg = location.pathname.replace(/^\/+|\/+$/g, '');
  if (SAY[seg]) return seg;
  const h = location.hash.slice(1);
  if (SAY[h]) return h;
  return document.body.dataset.tool || '';
};

// Closing with the keyboard returns focus to the row; after a tap or click that would only draw a focus ring
let byKeys = false;
addEventListener('keydown', () => (byKeys = true), true);
addEventListener('pointerdown', () => (byKeys = false), true);

function go(id, { push = true } = {}) {
  stop();
  pick(-1);
  closePop();
  closeBoOverlays();
  hideDoc();
  const was = tool;
  tool = id;
  document.body.classList.toggle('on', !!id);
  $$('.win').forEach((w) => {
    const active = w.id === `w-${id}`;
    w.classList.toggle('show', active);
    if (!active) w.classList.remove('wide');
  });
  FIRST.order.forEach((i) => $('a', row[i]).setAttribute('aria-expanded', String(i === id)));
  document.title = TITLES[id] || TITLES[''];

  const targetPath = id ? `/${id}/` : '/';
  if (location.pathname !== targetPath || location.hash) {
    history[push ? 'pushState' : 'replaceState'](null, '', targetPath);
  }
  if (id !== 'bo') eye.still();
  else if (!busyLogo.bo) eye.set(active.mood);
  if (id && id !== was) wake(id);
  if (!id && was && byKeys) $('a', row[was]).focus({ preventScroll: true });
  film(phone.matches ? id : '');
  if (phone.matches) return;

  if (id === 'tie') {
    T.load();
    if (!touch && T.file === PAGE) {
      T.ta.focus({ preventScroll: true });
      const a = T.ta.value.indexOf(page.title);
      if (a > 0) T.ta.setSelectionRange(a + page.title.length, a + page.title.length);
      T.paint();
    }
  }
  if (id === 'polypary') {
    fit();
    setTimeout(() => tool === 'polypary' && polyFile === GRAPH && play(), calm ? 0 : 480);
  }
  if (id === 'bo' && !touch) inp.focus({ preventScroll: true });
}

addEventListener('popstate', () => {
  const next = routeTool();
  if (next !== tool) go(next, { push: false });
});

$$('.shut, .min').forEach((b) => {
  b.onclick = () => go('');
});
$$('.zoom-win').forEach((b) => {
  b.onclick = () => b.closest('.win').classList.toggle('wide');
});

addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (menu) closeMenu();
    else if (card || $('.bsheet', B)) closeBoOverlays();
    else if (openList) shutOpenList();
    else if (pop) closePop();
    else if (tool) go('');
  }
  if (tool === 'bo' && (e.metaKey || e.ctrlKey) && '123'.includes(e.key)) {
    e.preventDefault();
    layout(['code', 'both', 'talk'][e.key - 1]);
  }
  const act = tool === 'tie' && e.ctrlKey && !e.metaKey && TIE_KEYS[e.key];
  if (act) {
    e.preventDefault();
    run[act]();
    if (!FOCUSES.includes(act)) sync();
  }
});
const TIE_KEYS = { s: 'save', w: 'closeTab', o: 'settings', q: 'quit', g: 'showDiff', p: 'goFile', f: 'find', d: 'goDef', e: 'mdPreview', n: 'nextMatch', _: 'comment', '/': 'comment' };

renderChat();
draw();
E.load();
T.load();
sync();
eye.still();

phone.onchange = () => go(tool, { push: false });

const start = routeTool();
if (start) go(start, { push: false });
