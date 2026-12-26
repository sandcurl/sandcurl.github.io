import { query } from '../../../shared/dom.js';
import { toolLinks } from '../elements.js';
import { playOnce } from './play-once.js';

const icon = query('.goblin-icon', toolLinks.goblin);

async function playAct() {
  icon.classList.add('playing');
  await Promise.allSettled(icon.getAnimations().map((animation) => animation.finished));
  icon.classList.remove('playing');
}

export const playGoblinLogo = () => playOnce('goblin', playAct);
