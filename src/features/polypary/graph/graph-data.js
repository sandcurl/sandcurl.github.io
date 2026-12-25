export const CARD = {
  draw: 0,
  headline: 1,
  shrink: 2,
  row: 3,
};

export const CALL_COLORS = {
  direct: '#8a8a8a',
  conditional: '#f0ac33',
  loop: '#0a93ff',
};

const callTo = (name, className) => {
  const classAttribute = className ? ` class="${className}"` : '';

  return `<u data-jump="${CARD[name]}"${classAttribute}>${name}</u>`;
};

const keyword = (text) => `<span class="k">${text}</span>`;
const number = (text) => `<span class="n">${text}</span>`;
const parameter = (name) => `${name}: <span class="s">string</span>`;

export const CARDS = [
  {
    name: 'draw',
    line: 4,
    left: 175,
    top: 0,
    width: 350,
    isExported: true,
    pageSelector: '.page h1',
    callers: [],
    code: [
      { markup: 'paint(page);' },
      { markup: `${callTo('headline')}(page.title);`, calls: CARD.headline },
      {
        markup: `${keyword('for')} (${keyword('const')} id ${keyword('of')} page.order) {`,
      },
      { markup: `  ${callTo('row', 'loop')}(id);`, calls: CARD.row, callType: 'loop' },
      { markup: '}' },
    ],
  },
  {
    name: 'headline',
    line: 12,
    left: 0,
    top: 232,
    width: 326,
    parameters: parameter('title'),
    pageSelector: '.page h1',
    callers: [CARD.draw],
    code: [
      { markup: `${keyword('if')} (title.length &gt; ${number('60')}) {` },
      { markup: `  ${callTo('shrink', 'cond')}();`, calls: CARD.shrink, callType: 'cond' },
      { markup: '}' },
      { markup: 'type(title);' },
    ],
  },
  {
    name: 'shrink',
    line: 19,
    left: 52,
    top: 476,
    width: 222,
    pageSelector: '.page h1',
    callers: [CARD.draw, CARD.headline],
    code: [{ markup: `page.size *= ${number('0.8')};` }],
  },
  {
    name: 'row',
    line: 23,
    left: 374,
    top: 232,
    width: 326,
    parameters: parameter('id'),
    pageSelector: '.rows',
    callers: [CARD.draw],
    code: [{ markup: 'add(logo(id), sentence(id));' }],
  },
];

export const WIRES = [
  {
    path: 'M270 150V188Q270 196 262 196H171Q163 196 163 204V222',
    arrow: { x: 163, y: 222 },
    color: CALL_COLORS.direct,
    target: CARD.headline,
  },
  {
    path: 'M430 150V188Q430 196 438 196H529Q537 196 537 204V222',
    arrow: { x: 537, y: 222 },
    color: CALL_COLORS.loop,
    target: CARD.row,
  },
  {
    path: 'M163 393V466',
    arrow: { x: 163, y: 466 },
    color: CALL_COLORS.conditional,
    target: CARD.shrink,
  },
];
