import { navigation } from '../../../shared/navigation.js';
import { runCommand } from './commands.js';

const COMMAND_BY_KEY = {
  s: 'save',
  w: 'closeTab',
  o: 'settings',
  q: 'quit',
  g: 'showDiff',
  p: 'goToFile',
  f: 'find',
  d: 'goToDefinition',
  e: 'markdownPreview',
  n: 'nextMatch',
  _: 'toggleComment',
  '/': 'toggleComment',
};

addEventListener('keydown', (event) => {
  if (navigation.tool !== 'tie' || !event.ctrlKey || event.metaKey) return;

  const command = COMMAND_BY_KEY[event.key];
  if (!command) return;

  event.preventDefault();
  runCommand(command);
});
