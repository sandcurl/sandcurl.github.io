import { escapeHtml, html, query, queryAll } from '../../shared/dom.js';
import { prefersReducedMotion } from '../../shared/environment.js';
import { windowControls } from '../../shared/icons.js';
import { leavingTool, toolWindowOpened } from '../../shared/navigation.js';
import { writePageFile } from '../../shared/page/page-file.js';
import { page, pageChanged } from '../../shared/page/page.js';
import { createScene } from './goblin-scene.js';
import { GO_LINES, GOBLIN_LINES } from './page-code.js';

const MAX_TITLE_LENGTH = 200;
const MIN_SIZE = 14;
const MAX_SIZE = 96;

const TOKENS =
  /(?<comment>\/\/.*)|(?<value>"(?:[^"\\]|\\.)*"|\b\d+(?:\.\.\d+)?\b)|(?<keyword>\b(?:package|import|type|struct|var|func|return|if)\b)|(?<type>\b(?:string|int|error|Page)\b!?)|(?<text>[^\w"/]+|\w+|.)/g;

const HELLO = `You wrote ${GOBLIN_LINES.length} lines. I wrote ${GO_LINES.length}.\nGo on, change a yellow box.`;

const EXPLANATIONS = {
  title: 'You set the limit for Title.\nI wrote the check.',
  size: 'You set the limit for Size.\nI wrote the check.',
  check: 'You wrote one question mark.\nI wrote the error check.',
  result: 'string! can fail.\nIn Go, that is a string and an error.',
};

const INPUTS = {
  title: '"<input name="title" aria-label="Title" spellcheck="false" autocomplete="off">"',
  size: '<input name="size" aria-label="Size" inputmode="numeric" autocomplete="off">',
};

const highlight = (line) =>
  [...line.matchAll(TOKENS)]
    .map(({ groups }) => {
      const [name, text] = Object.entries(groups).find(([, value]) => value !== undefined);
      return `<span class="g-${name}">${escapeHtml(text)}</span>`;
    })
    .join('');

const renderLine = ([group, line], index, content) =>
  `<div class="gline" data-group="${group}" style="--i:${index}">${content || ' '}</div>`;

const goblinCode = GOBLIN_LINES.map((entry, index) => {
  const [before, name, after] = entry[1].split(/\{(title|size)\}/);
  const content = highlight(before) + (name ? INPUTS[name] + after : '');

  return renderLine(entry, index, content);
});

const goCode = GO_LINES.map((entry, index) => renderLine(entry, index, highlight(entry[1])));

const goblinWindow = query('#w-goblin');

goblinWindow.innerHTML = html`
  <div class="gpanels">
    <section class="gpanel" aria-label=".goblin/page.goblin">
      <header>${windowControls}<h2>.goblin/page.goblin</h2><b>${GOBLIN_LINES.length} lines</b></header>
      <div class="gcode">${goblinCode}</div>
    </section>
    <section class="gpanel" aria-label="page.go">
      <header><h2>page.go</h2><b>${GO_LINES.length} lines</b></header>
      <div class="gcode gout" tabindex="0">${goCode}</div>
    </section>
  </div>
  <div class="gpanel gtalk">
    <p class="gsays" aria-hidden="true"><span></span><i></i></p>
    <p class="gannounce" role="status"></p>
    <canvas class="gactor" aria-hidden="true"></canvas>
    <i class="garrow" aria-hidden="true"></i>
  </div>
`;

const titleInput = query('[name="title"]', goblinWindow);
const sizeInput = query('[name="size"]', goblinWindow);
const output = query('.gout', goblinWindow);
const lines = queryAll('.gline', goblinWindow);

const actorCanvas = query('.gactor', goblinWindow);

const scene = createScene({
  canvas: actorCanvas,
  dialogue: query('.gsays', goblinWindow),
  letters: query('.gsays span', goblinWindow),
  unsaid: query('.gsays i', goblinWindow),
  announcement: query('.gannounce', goblinWindow),
});

let litGroup = '';

const isWholeNumber = (text) => /^-?\d+$/.test(text);

function findProblems() {
  const length = [...titleInput.value].length;
  const size = Number(sizeInput.value);
  const found = {};

  if (!titleInput.value.trim() || length > MAX_TITLE_LENGTH)
    found.title = 'Title must be 1 to 200 characters.\nI checked it for you.';

  if (!isWholeNumber(sizeInput.value)) found.size = 'Size must be a whole number.\nI checked it for you.';
  else if (size < MIN_SIZE || size > MAX_SIZE) found.size = 'Size must be 14 to 96.\nI checked it for you.';

  return found;
}

function paintValues() {
  titleInput.style.width = `${Math.max(1, titleInput.value.length)}ch`;
  sizeInput.style.width = `${Math.max(2, sizeInput.value.length)}ch`;

  const found = findProblems();

  titleInput.setAttribute('aria-invalid', 'title' in found);
  sizeInput.setAttribute('aria-invalid', 'size' in found);

  const values = { title: JSON.stringify(titleInput.value), size: sizeInput.value };

  GO_LINES.forEach(([, line], index) => {
    const name = line.match(/\{(title|size)\}/)?.[1];
    if (!name || (name === 'size' && !isWholeNumber(values.size))) return;

    lines[GOBLIN_LINES.length + index].innerHTML = highlight(
      line.replace(`{${name}}`, () => values[name]),
    );
  });

  return found;
}

function readPage() {
  titleInput.value = page.title;
  sizeInput.value = page.size;
  paintValues();
}

function lightGroup(group) {
  if (group === litGroup) return;
  litGroup = group;

  lines.forEach((line) => {
    line.classList.toggle('lit-line', !!group && line.dataset.group === group);
  });
}

function showInOutput(group) {
  const matches = group ? queryAll(`[data-group="${group}"]`, output) : [];
  const target = matches.find((line) => line.textContent.startsWith('func')) ?? matches[0];
  if (!target) return;

  output.scrollTo({
    top: target.offsetTop - output.clientHeight / 3,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });
}

function lookAt(clientX, clientY) {
  const face = actorCanvas.getBoundingClientRect();
  const reach = goblinWindow.clientWidth / 2;

  scene.look(
    (clientX - (face.left + face.width / 2)) / reach,
    (face.top + face.height * 0.55 - clientY) / reach,
  );
}

function lookAtElement(element) {
  const { right, top } = element.getBoundingClientRect();
  lookAt(right, top);
}

function reactTo(size, title) {
  if (size > page.size) return 'Bigger! I like it.';
  if (size < page.size) return 'Smaller. Fine by me.';
  if (title !== page.title) return 'New title. It fits.';

  return '';
}

goblinWindow.addEventListener('input', (event) => {
  const found = paintValues();
  const title = found.title ? page.title : titleInput.value;
  const size = found.size ? page.size : Number(sizeInput.value);
  const reaction = reactTo(size, title);
  const problem = found[event.target.name] ?? found.size ?? found.title;

  lookAtElement(event.target);
  if (problem) scene.say(problem, 'no');
  else scene.say(reaction || HELLO, size > page.size ? 'laugh' : 'yes');

  if (!reaction) return;

  Object.assign(page, { title, size });
  writePageFile();
});

goblinWindow.addEventListener('focusin', ({ target }) => {
  if (target.matches('input')) lookAtElement(target);
});

goblinWindow.addEventListener('pointermove', (event) => lookAt(event.clientX, event.clientY));

goblinWindow.addEventListener('pointerover', (event) => {
  const line = event.target.closest('.gline');
  const group = line?.dataset.group ?? '';
  if (group === litGroup) return;

  lightGroup(group);
  if (!group) return;

  if (!output.contains(line)) showInOutput(group);
  if (!query('[aria-invalid="true"]', goblinWindow)) scene.say(EXPLANATIONS[group]);
});

goblinWindow.addEventListener('pointerleave', () => lightGroup(''));

pageChanged.subscribe(() => {
  if (!goblinWindow.contains(document.activeElement)) readPage();
});

toolWindowOpened.subscribe((tool) => {
  if (tool === 'goblin') scene.start(HELLO);
});

leavingTool.subscribe(() => {
  scene.stop();
  readPage();
});
