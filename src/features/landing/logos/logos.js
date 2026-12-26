import { toolActivity } from '../../../shared/tool-activity.js';
import { toolChanged } from '../../../shared/navigation.js';
import { TOOL_IDS } from '../../../shared/page/page.js';
import { toolLinks } from '../elements.js';
import { playBoLogo } from './bo-logo.js';
import { playGoblinLogo } from './goblin-logo.js';
import { playPolyparyLogo } from './polypary-logo.js';
import { playTieLogo } from './tie-logo.js';

const PLAY_LOGO = {
  tie: playTieLogo,
  polypary: playPolyparyLogo,
  bo: playBoLogo,
  goblin: playGoblinLogo,
};

TOOL_IDS.forEach((id) => {
  toolLinks[id].onpointerenter = (event) => {
    if (event.pointerType === 'mouse' && !toolActivity.isGraphPlaying) PLAY_LOGO[id]();
  };
});

toolChanged.subscribe((tool, previousTool) => {
  if (tool && tool !== previousTool) PLAY_LOGO[tool]();
});

export function playAllLogos() {
  Object.values(PLAY_LOGO).forEach((playLogo) => playLogo());
}
