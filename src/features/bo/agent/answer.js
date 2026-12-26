import { createElement, escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { prefersReducedMotion } from '../../../shared/environment.js';
import { createFace } from '../../../shared/eyes/faces.js';
import { formatProperty } from '../../../shared/page/page-format.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { wait } from '../../../shared/timing.js';
import { workspace } from '../../../shared/workspace/workspace.js';
import { addedLine, removedLine } from '../review/diff-lines.js';
import { openReview } from '../review/review-state.js';

const WORD_DELAY = 38;
const TIMER_INTERVAL = 250;

const answerMarkup = html`
  <svg aria-hidden="true"></svg>
  <p class="step">Working... 0s</p>
`;

const scrollToEnd = (log) => {
  log.scrollTop = log.scrollHeight;
};

export function createAnswer(session, message) {
  const { log } = session;
  const element = createElement('div', 'ans', answerMarkup);

  query('.hello', log)?.remove();
  log.append(createElement('p', 'me', escapeHtml(message)), element);

  const face = createFace(query('svg', element), { mood: 'working' });
  const progress = query('.step', element);
  const startedAt = Date.now();

  const timer = setInterval(() => {
    const seconds = Math.floor((Date.now() - startedAt) / 1000);
    progress.textContent = `Working... ${seconds}s`;
  }, TIMER_INTERVAL);

  const append = (tag, className, markup) => {
    const child = createElement(tag, className, markup);

    element.append(child);
    scrollToEnd(log);

    return child;
  };

  return {
    face,

    scrollToEnd: () => scrollToEnd(log),

    hideProgress() {
      clearInterval(timer);
      progress.remove();
    },

    addStep: (markup) => append('p', 'step', markup),

    async say(text, isCurrent) {
      const paragraph = append('p', '', '');
      const words = text.split(' ');
      const firstCount = prefersReducedMotion ? words.length : 1;

      for (let count = firstCount; count <= words.length; count++) {
        if (!isCurrent()) return;

        paragraph.textContent = words.slice(0, count).join(' ');
        scrollToEnd(log);
        await wait(WORD_DELAY);
      }
    },

    askPermission() {
      const question = append(
        'div',
        'nest allow',
        html`
          <p>Edit <code>${workspace.pagePath}</code>?</p>
          <div class="permissions">
            <button class="rbtn hi">${icons.check}Allow</button>
            <button class="rbtn">${icons.close}Deny</button>
          </div>
        `,
      );
      const [allowButton, denyButton] = queryAll('button', question);

      return new Promise((resolve) => {
        const answer = (isAllowed) => {
          question.remove();
          resolve(isAllowed);
        };

        denyButton.onclick = () => answer(false);
        allowButton.onclick = () => answer(true);
      });
    },

    removeQuestion: () => query('.allow', element)?.remove(),

    showEdit(edits) {
      const counts = `+${edits.length} −${edits.length}`;

      const summary = append(
        'p',
        'step',
        html`
          <button aria-expanded="true">
            ${icons.chevronDown}Edited 1 file <small>${counts}</small>
          </button>
        `,
      );

      const lines = edits.map(
        ({ property, before, after }) =>
          removedLine(formatProperty(property, before)) +
          addedLine(formatProperty(property, after)),
      );

      const details = append(
        'div',
        'nest',
        html`
          <p>Edit <code>${workspace.pagePath}</code><button>Review diff ›</button></p>
          <div class="diff">${lines}</div>
        `,
      );

      const summaryButton = query('button', summary);

      summaryButton.onclick = () => {
        details.hidden = !details.hidden;
        summaryButton.setAttribute('aria-expanded', String(!details.hidden));
        query('.ic', summary).outerHTML = details.hidden ? icons.chevronRight : icons.chevronDown;
      };

      query('button', details).onclick = openReview;
    },
  };
}
