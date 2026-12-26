import { prefersReducedMotion } from '../../shared/environment.js';
import { createActor, createPainter, HEIGHT, RESTING_POSE, WIDTH } from './goblin-actor.js';

const FRAME = 1 / 24;
const LONGEST_FRAME = 0.1;
const LETTERS_PER_SECOND = 42;
const FIRST_WORDS_DELAY = 0.9;

/** Runs the goblin on a canvas and types what he says next to him. */
export function createScene({ canvas, dialogue, letters, unsaid, announcement }) {
  const actor = createActor();
  const paint = createPainter();
  const context = canvas.getContext('2d');
  let text = '';
  let shownLetters = 0;
  let silence = 0;
  let frameRequest = 0;
  let previousTime = 0;

  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  const draw = (pose) => context.putImageData(new ImageData(paint(pose), WIDTH, HEIGHT), 0, 0);

  // The unsaid part is there but invisible, so words never jump to the next line
  function showLetters(count) {
    letters.textContent = text.slice(0, count);
    unsaid.textContent = text.slice(count);
    dialogue.classList.toggle('done', count >= text.length);
  }

  function step(seconds) {
    silence = Math.max(0, silence - seconds);

    if (!silence && shownLetters < text.length) {
      shownLetters = Math.min(text.length, shownLetters + seconds * LETTERS_PER_SECOND);
      showLetters(shownLetters);
    }

    actor.isTalking = !silence && shownLetters < text.length;
    draw(actor.step(seconds));
  }

  function run(time) {
    frameRequest = requestAnimationFrame(run);

    const seconds = (time - previousTime) / 1000;
    if (seconds < FRAME) return;

    previousTime = time;
    step(Math.min(seconds, LONGEST_FRAME));
  }

  function say(words, gesture) {
    if (words === text) return;

    text = words;
    shownLetters = 0;
    announcement.textContent = words;

    if (prefersReducedMotion) {
      showLetters(words.length);
    } else if (gesture) actor.gesture(gesture);
  }

  return {
    say,
    look: actor.look,

    start(words) {
      cancelAnimationFrame(frameRequest);
      text = '';
      say(words);
      showLetters(prefersReducedMotion ? words.length : 0);

      if (prefersReducedMotion) {
        draw(RESTING_POSE);
        return;
      }

      silence = FIRST_WORDS_DELAY;
      previousTime = performance.now();
      actor.enter();
      frameRequest = requestAnimationFrame(run);
    },

    stop: () => cancelAnimationFrame(frameRequest),
  };
}
