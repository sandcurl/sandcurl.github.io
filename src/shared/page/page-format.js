const formatValue = (value) =>
  Array.isArray(value)
    ? `[${value.map((item) => JSON.stringify(item)).join(', ')}]`
    : JSON.stringify(value);

export const formatProperty = (name, value) => `${name}: ${formatValue(value)},`;

export const formatPage = (page) =>
  [
    'import type { Page } from "./dom";',
    '',
    'export const page: Page = {',
    ...Object.entries(page).map(([name, value]) => `  ${formatProperty(name, value)}`),
    '};',
    '',
  ].join('\n');
