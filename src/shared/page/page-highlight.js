import { query, queryAll } from '../dom.js';

export function highlightOnPage(selector) {
  queryAll('.lit').forEach((element) => element.classList.remove('lit'));

  if (selector) query(selector).classList.add('lit');
}
