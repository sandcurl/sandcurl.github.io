import { query, queryAll } from '../../../shared/dom.js';
import { wait } from '../../../shared/timing.js';
import { graphStepChanged, graphStopped, toolActivity } from '../../../shared/tool-activity.js';
import { toolLinks } from '../elements.js';
import { playOnce } from './play-once.js';

const NO_BLOCK = -1;
const OPEN_DELAY = 380;
const BLOCK_DELAY = 260;
const CLOSE_DELAY = 240;

const logo = query('svg', toolLinks.polypary);
const blocks = queryAll('g', logo);

function highlightBlock(activeIndex) {
  logo.classList.add('apart');
  logo.classList.toggle('run', activeIndex !== NO_BLOCK);

  blocks.forEach((block, index) => {
    block.classList.toggle('now', index === activeIndex);
  });
}

const joinBlocks = () => logo.classList.remove('apart', 'run');

async function runThroughBlocks() {
  highlightBlock(NO_BLOCK);
  await wait(OPEN_DELAY);

  for (const index of blocks.keys()) {
    if (toolActivity.isGraphPlaying) return;

    highlightBlock(index);
    await wait(BLOCK_DELAY);
  }

  highlightBlock(NO_BLOCK);
  await wait(CLOSE_DELAY);

  if (!toolActivity.isGraphPlaying) joinBlocks();
}

graphStepChanged.subscribe(highlightBlock);
graphStopped.subscribe(joinBlocks);

export const playPolyparyLogo = () => playOnce('polypary', runThroughBlocks);
