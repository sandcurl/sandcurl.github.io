import { escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { isTouchDevice } from '../../../shared/environment.js';
import { fileIcon } from '../../../shared/icons.js';
import { toolWindowOpened } from '../../../shared/navigation.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { listFiles } from '../../../shared/workspace/workspace.js';
import { askAgent } from '../agent/ask-agent.js';
import { closeMenu, firstMenuButton, isMenuOpen, showMenu } from '../overlays/overlays.js';
import { agentStatusChanged, sessions, sessionsChanged } from '../sessions/sessions.js';
import { kit } from '../skills/kit.js';
import { boWindow, messageForm, messageInput } from '../window/window.js';
import { updateSkillMenu } from './skill-menu.js';

const COMMAND_IN_PROGRESS = /^\/\S*$/;

const sendButton = query('.bsend', boWindow);
const addButton = query('.bcmd', boWindow);
const queueElement = query('.queue', boWindow);

const focusInput = () => messageInput.focus({ preventScroll: true });

function sendButtonState(isBusy, hasText) {
  if (!isBusy) return { label: 'Send', icon: icons.arrowUp };
  if (hasText) return { label: 'Queue', icon: icons.arrowUp };

  return { label: 'Stop', icon: '<i class="stop"></i>' };
}

const renderQueuedMessage = (message, index) => html`
  <span>
    Queued: ${escapeHtml(message)}
    <button type="button" class="ib" data-q="${index}" aria-label="Remove">${icons.close}</button>
  </span>
`;

function renderQueue({ queue }) {
  queueElement.hidden = !queue.length;
  queueElement.innerHTML = queue.map(renderQueuedMessage).join('');

  queryAll('[data-q]', queueElement).forEach((button) => {
    button.onclick = () => {
      queue.splice(button.dataset.q, 1);
      renderComposer();
    };
  });
}

function renderComposer() {
  const session = sessions.active;
  const hasText = messageInput.value.trim() !== '';
  const hasMessages = query('.me', session.log) !== null;
  const { label, icon } = sendButtonState(session.isBusy, hasText);

  sendButton.innerHTML = icon;
  sendButton.title = label;
  sendButton.setAttribute('aria-label', label);
  sendButton.disabled = !hasText && !session.isBusy;

  messageInput.placeholder = hasMessages ? 'Reply' : 'Type / for commands';
  renderQueue(session);
}

function setMessage(text) {
  messageInput.value = text;
  focusInput();
  renderComposer();
}

function insertText(text) {
  const { value } = messageInput;
  const needsSpace = value !== '' && !/\s$/.test(value);

  setMessage(`${value}${needsSpace ? ' ' : ''}${text}`);
}

function showFileMenu() {
  const items = listFiles().map((path) => ({
    label: path,
    icon: fileIcon(path),
    run: () => insertText(`@${path} `),
  }));

  showMenu(addButton, ['Files', ...items], { opensUpwards: true });
}

function startSkillCommand() {
  setMessage('/');
  updateSkillMenu(setMessage);
}

function isUnfinishedCommand() {
  const { value } = messageInput;
  const isSkillName = kit.items.some((item) => `/${item.name}` === value);

  return COMMAND_IN_PROGRESS.test(value) && !isSkillName;
}

function sendMessage() {
  const session = sessions.active;
  const message = messageInput.value.trim();

  closeMenu();
  messageInput.value = '';

  if (message && session.isBusy) session.queue.push(message);
  else if (message) askAgent(session, message);
  else if (session.isBusy) session.stop();

  renderComposer();
}

addButton.onclick = () =>
  showMenu(
    addButton,
    [
      'Add to message',
      { label: 'Files or folders', icon: icons.file, run: showFileMenu },
      { label: 'Skill', icon: icons.skill, run: startSkillCommand },
    ],
    { opensUpwards: true },
  );

messageInput.oninput = () => {
  updateSkillMenu(setMessage);
  renderComposer();
};

messageInput.onkeydown = (event) => {
  if (event.key !== 'Enter' || !isMenuOpen() || !isUnfinishedCommand()) return;

  event.preventDefault();
  firstMenuButton()?.click();
};

messageForm.onsubmit = (event) => {
  event.preventDefault();
  sendMessage();
};

sessionsChanged.subscribe(renderComposer);
agentStatusChanged.subscribe(renderComposer);

toolWindowOpened.subscribe((tool) => {
  if (tool === 'bo' && !isTouchDevice) focusInput();
});
