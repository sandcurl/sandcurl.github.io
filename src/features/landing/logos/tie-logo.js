import { query, queryAll } from '../../../shared/dom.js';
import { wait } from '../../../shared/timing.js';
import { toolLinks } from '../elements.js';
import { playOnce } from './play-once.js';

const CARET_POSITIONS = [-133.5, -90, -73, 0];
const FIRST_LETTER_DELAY = 260;
const LETTER_DELAY = 135;

const logo = query('svg', toolLinks.tie);
const letters = queryAll('.l', logo);
const caret = query('.caret', logo);

const showLetters = (count) =>
  letters.forEach((letter, index) => {
    letter.style.opacity = index < count ? 1 : 0;
  });

async function typeLetters() {
  logo.classList.add('typing');

  for (const [typedLetters, position] of CARET_POSITIONS.entries()) {
    showLetters(typedLetters);
    caret.setAttribute('transform', `translate(${position})`);
    await wait(typedLetters === 0 ? FIRST_LETTER_DELAY : LETTER_DELAY);
  }

  logo.classList.remove('typing');
}

export const playTieLogo = () => playOnce('tie', typeLetters);
