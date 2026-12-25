import { query } from '../../../shared/dom.js';
import { createFace } from '../../../shared/eyes/faces.js';
import { HELLO_DURATION } from '../../../shared/eyes/moods.js';
import { navigation, toolChanged } from '../../../shared/navigation.js';
import { wait } from '../../../shared/timing.js';
import { agentMoodChanged, toolActivity } from '../../../shared/tool-activity.js';
import { toolLinks } from '../elements.js';
import { isLogoPlaying, playOnce } from './play-once.js';

const REST_DELAY = 350;

const isBoOpen = () => navigation.tool === 'bo';

const { eyes } = createFace(query('svg', toolLinks.bo), {
  isMonochrome: true,
  isAnimated: () => isBoOpen() || isLogoPlaying('bo'),
  followsPointer: isBoOpen,
});

async function sayHello() {
  if (eyes.mood !== 'rest') return;

  eyes.setMood('hello');
  await wait(HELLO_DURATION);

  if (eyes.mood === 'hello') eyes.setMood('rest');
  await wait(REST_DELAY);

  if (!isBoOpen()) eyes.rest();
}

toolChanged.subscribe(() => {
  if (!isBoOpen()) eyes.rest();
  else if (!isLogoPlaying('bo')) eyes.setMood(toolActivity.agentMood);
});

agentMoodChanged.subscribe((mood) => {
  if (isBoOpen()) eyes.setMood(mood);
});

export const playBoLogo = () => playOnce('bo', sayHello);
