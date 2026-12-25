import { query, queryAll } from '../../../shared/dom.js';
import { wait } from '../../../shared/timing.js';
import { graphStepChanged, graphStopped, toolActivity } from '../../../shared/tool-activity.js';
import { toolLinks } from '../elements.js';
import { playOnce } from './play-once.js';

const NO_BLOCK = -1;
const OPEN_DELAY = 500;
const BLOCK_DELAY = 440;
const CLOSE_DELAY = 240;

const logo = query('svg', toolLinks.polypary);
const blocks = queryAll('g', logo);
const [callingIndex, ...calledIndexes] = blocks.keys();
const flows = queryAll('.flow', logo);

function highlightBlock(activeIndex) {
  logo.classList.add('apart');
  logo.classList.toggle('run', activeIndex !== NO_BLOCK);

  calledIndexes.forEach((blockIndex, flowIndex) => {
    const isActive = blockIndex === activeIndex;

    blocks[blockIndex].classList.toggle('now', isActive);
    flows[flowIndex].classList.toggle('now', isActive);
  });
}

const joinBlocks = () => logo.classList.remove('apart', 'run');

async function runThroughBlocks() {
  highlightBlock(callingIndex);
  await wait(OPEN_DELAY);

  for (const index of calledIndexes) {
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
