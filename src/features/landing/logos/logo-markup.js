import { html } from '../../../shared/dom.js';

const tieLogo = html`
  <svg viewBox="1.5 2 120 84" aria-hidden="true">
    <path class="l" d="M11.5 9.500H27.500V25.500H39.500V37.500H27.500V64Q27.500 69.500 33 69.500H39.500V82.500H31Q11.500 82.500 11.500 65V37.500H1.500V25.500H11.500Z"/>
    <path class="l" d="M43.500 25.500H59.500V82.500H43.500ZM42.800 9.700a8.700 8.700 0 1 0 17.400 0a8.700 8.700 0 1 0-17.400 0z"/>
    <path class="l" fill-rule="evenodd" d="M121.500 57.500H80.500C81 66.500 86.300 71.500 94 71.500Q102.600 71.500 105.500 64.500H120.600C117.800 76.400 107.700 83.500 93.500 83.500C76 83.500 65.300 71.500 65.300 53.800C65.300 36.300 76.700 24 93.400 24C111 24 121.500 36 121.500 53.700ZM80.500 47.500H106.200C105.500 40.200 101 36 93.400 36C86.500 36 81.800 40.500 80.500 47.500Z"/>
    <path class="caret" d="M135 2h7v84h-7z"/>
  </svg>
`;

const polyparyLogo = html`
  <svg class="poly" viewBox="0 0 96 96" aria-hidden="true">
    <path class="w" d="M48 36V48M4 62V48H92V62"/>
    <g class="b0"><path d="M24 0h48v48H24z"/></g>
    <g class="b1"><path d="M0 96V48a48 48 0 0 1 48 48z"/></g>
    <g class="b2"><path d="M96 96V48a48 48 0 0 0-48 48z"/></g>
  </svg>
`;

const boLogo = '<svg aria-hidden="true"></svg>';

export const LOGO_MARKUP = {
  tie: tieLogo,
  polypary: polyparyLogo,
  bo: boLogo,
};
