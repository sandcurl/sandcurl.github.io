import { escapeHtml } from '../../../shared/dom.js';
import { writePageFile } from '../../../shared/page/page-file.js';
import { isSameValue, page } from '../../../shared/page/page.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { wait } from '../../../shared/timing.js';
import { workspace } from '../../../shared/workspace/workspace.js';
import {
  agentStatusChanged,
  NEW_SESSION_TITLE,
  sessionsChanged,
  setSessionMood,
} from '../sessions/sessions.js';
import { findEnabledItem } from '../skills/kit.js';
import { AGENTS, PERMISSIONS } from './agent-options.js';
import { createAnswer } from './answer.js';
import { understand } from './understand.js';

const THINKING_DURATION = 1300;
const READING_DURATION = 420;
const EDITING_DURATION = 350;
const RESULT_MOOD_DURATION = 2200;
const COST_PER_MESSAGE = 0.02;
const MAX_TITLE_LENGTH = 24;

const CONFUSED_REPLY =
  'This is a copy of Bo, so I only know a few things: colors, bigger or smaller, the order, and the headline. Try “put Bo first” or “say Hello”.';

const PROPERTY_NAMES = {
  background: 'background',
  text: 'text color',
  size: 'headline size',
  title: 'headline',
  order: 'order',
};

const shortTitle = (message) =>
  message.length > MAX_TITLE_LENGTH ? `${message.slice(0, MAX_TITLE_LENGTH - 2)}…` : message;

const withoutMentions = (message) => message.replace(/@\S+\s*/g, '');

const describeProperties = (properties) =>
  properties.map((property) => PROPERTY_NAMES[property]).join(' and ');

function findSkill(message) {
  const [, name, rest] = message.match(/^\/([\w-]+)\s*(.*)$/s) ?? [];
  const skill = name && findEnabledItem(name);

  return skill ? { name: skill.name, message: `${skill.text} ${rest}` } : null;
}

function recordEdits(edits) {
  edits.forEach(({ property, before, after }) => {
    const openEdit = workspace.agentEdits.find(
      (edit) => edit.property === property && !edit.answer,
    );

    if (openEdit) openEdit.after = after;
    else workspace.agentEdits.push({ property, before, after });
  });

  workspace.agentEdits = workspace.agentEdits.filter(
    ({ before, after }) => !isSameValue(before, after),
  );
}

function editPage(properties, changes) {
  const edits = properties.map((property) => ({
    property,
    before: page[property],
    after: changes[property],
  }));

  Object.assign(page, changes);
  recordEdits(edits);
  writePageFile();

  return edits;
}

async function respond({ session, message, answer, isCurrent, setMood }) {
  const say = (text) => answer.say(text, isCurrent);

  await wait(THINKING_DURATION);
  if (!isCurrent()) return null;
  answer.hideProgress();

  const skill = findSkill(message);
  if (skill) answer.addStep(`${icons.skill}Used ${escapeHtml(skill.name)}`);

  const request = understand(withoutMentions(skill?.message ?? message));

  if (!request) {
    await say(CONFUSED_REPLY);
    return 'stopped';
  }

  const { reply, changes } = request;
  const properties = Object.keys(changes).filter(
    (property) => !isSameValue(page[property], changes[property]),
  );

  if (!properties.length) {
    await say('It’s already like that.');
    return 'done';
  }

  answer.addStep(`${icons.check}Read the code · 1 file`);
  await wait(READING_DURATION);
  if (!isCurrent()) return null;

  const agent = AGENTS[session.options.agent];

  if (agent.isReadOnly) {
    const names = describeProperties(properties);

    await say(
      `I would change the ${names} in ${workspace.pagePath}. The ${agent.label} agent never edits, so the page is as it was.`,
    );
    return 'done';
  }

  if (PERMISSIONS[session.options.permissions].asksFirst) {
    setMood('asking');
    const isAllowed = await answer.askPermission();
    if (!isCurrent()) return null;

    setMood('working');

    if (!isAllowed) {
      await say('Okay, I left the page as it was.');
      return 'stopped';
    }
  }

  answer.showEdit(editPage(properties, changes));
  await wait(EDITING_DURATION);
  if (!isCurrent()) return null;

  await say(reply);
  return 'done';
}

export async function askAgent(session, message) {
  const turn = ++session.turn;
  const isCurrent = () => turn === session.turn;

  session.isBusy = true;
  if (session.title === NEW_SESSION_TITLE) session.title = shortTitle(message);

  const answer = createAnswer(session, message);
  session.answerFace = answer.face;

  const setMood = (mood) => {
    answer.face.eyes.setMood(mood);
    setSessionMood(session, mood);
  };

  const finish = async (mood) => {
    session.isBusy = false;
    session.cost += COST_PER_MESSAGE;
    setMood(mood);
    agentStatusChanged.emit();

    const nextMessage = session.queue.shift();
    if (nextMessage) {
      askAgent(session, nextMessage);
      return;
    }

    await wait(RESULT_MOOD_DURATION);
    if (isCurrent() && !session.isBusy) setSessionMood(session, 'rest');
  };

  session.stop = () => {
    session.turn++;
    answer.hideProgress();
    answer.removeQuestion();
    answer.addStep('Stopped');
    finish('stopped');
  };

  setMood('working');
  sessionsChanged.emit();
  answer.scrollToEnd();

  const resultMood = await respond({ session, message, answer, isCurrent, setMood });

  if (resultMood && isCurrent()) finish(resultMood);
}
