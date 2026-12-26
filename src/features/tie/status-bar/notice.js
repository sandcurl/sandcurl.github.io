import { refreshWindows } from '../../../shared/refresh.js';

const NOTICE_DURATION = 2200;

export const notice = { text: '' };

let hideTimer = 0;

export function showNotice(text) {
  notice.text = text;
  refreshWindows();

  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => {
    notice.text = '';
    refreshWindows();
  }, NOTICE_DURATION);
}

export function copyText(text, message = 'Copied') {
  navigator.clipboard?.writeText(text).then(
    () => showNotice(message),
    () => showNotice('Could not copy'),
  );
}
