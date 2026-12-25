import { createElement, queryAll } from '../../../shared/dom.js';

const MESSAGES = '.me, .ans > p:not(.step)';

const formatMessage = (message) =>
  message.classList.contains('me') ? `**You:** ${message.textContent}` : message.textContent;

export function exportSession({ title, log }) {
  const messages = queryAll(MESSAGES, log).map(formatMessage).join('\n\n');
  const file = new Blob([`# ${title}\n\n${messages}\n`], { type: 'text/markdown' });
  const link = createElement('a');

  link.href = URL.createObjectURL(file);
  link.download = `${title.replace(/[^\w-]+/g, '-')}.md`;
  link.click();

  URL.revokeObjectURL(link.href);
}
