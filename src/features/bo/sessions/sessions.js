import { createElement, html, query } from '../../../shared/dom.js';
import { createFace } from '../../../shared/eyes/faces.js';
import { createSignal } from '../../../shared/signal.js';
import { setAgentMood } from '../../../shared/tool-activity.js';
import { defaultOptions } from '../agent/agent-options.js';
import { layout, setLayout } from '../layout/layout.js';

export const NEW_SESSION_TITLE = 'New session';

const welcomeMarkup = html`
  <div class="hello">
    <svg aria-hidden="true"></svg>
    <b>What should we work on?</b>
    <span>sandcurl</span>
  </div>
`;

export const sessionsChanged = createSignal();
export const agentStatusChanged = createSignal();

function createSession() {
  const log = createElement('div', 'log', welcomeMarkup);
  log.setAttribute('aria-live', 'polite');

  return {
    title: NEW_SESSION_TITLE,
    mood: 'rest',
    isBusy: false,
    turn: 0,
    queue: [],
    cost: 0,
    options: { ...defaultOptions },
    log,
    welcomeFace: createFace(query('svg', log)),
    answerFace: null,
    tabFace: null,
    stop: null,
  };
}

const firstSession = createSession();

export const sessions = {
  all: [firstSession],
  active: firstSession,
};

export const hasOnlyEmptySession = () =>
  sessions.all.length === 1 && query('.hello', sessions.active.log) !== null;

export function setSessionMood(session, mood) {
  session.mood = mood;
  session.tabFace?.eyes.setMood(mood);

  if (session === sessions.active) setAgentMood(mood);
}

export function openSession(session) {
  sessions.active = session;
  if (layout.name === 'code') setLayout('both');

  sessionsChanged.emit();
  setAgentMood(session.mood);
}

export function startSession() {
  const session = createSession();

  sessions.all.push(session);
  openSession(session);
}

export function closeSession(session) {
  const index = sessions.all.indexOf(session);

  session.turn++;
  session.queue = [];
  sessions.all = sessions.all.filter((other) => other !== session);
  if (!sessions.all.length) sessions.all = [createSession()];

  const isActive = session === sessions.active;
  openSession(isActive ? sessions.all[Math.max(0, index - 1)] : sessions.active);
}

export function renameSession(session, title) {
  if (title) session.title = title;

  sessionsChanged.emit();
}
