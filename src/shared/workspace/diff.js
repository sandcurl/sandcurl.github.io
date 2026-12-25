import { workspace } from './workspace.js';

function commonLineCounts(before, after) {
  const counts = Array.from({ length: before.length + 1 }, () => new Uint16Array(after.length + 1));

  for (let i = before.length - 1; i >= 0; i--) {
    for (let j = after.length - 1; j >= 0; j--) {
      counts[i][j] =
        before[i] === after[j]
          ? counts[i + 1][j + 1] + 1
          : Math.max(counts[i + 1][j], counts[i][j + 1]);
    }
  }

  return counts;
}

function diffLines(before, after) {
  const counts = commonLineCounts(before, after);
  const lines = [];
  let i = 0;
  let j = 0;

  while (i < before.length || j < after.length) {
    const hasBefore = i < before.length;
    const hasAfter = j < after.length;

    if (hasBefore && hasAfter && before[i] === after[j]) {
      lines.push({ sign: ' ', text: before[i], lineNumber: j + 1 });
      i++;
      j++;
    } else if (hasBefore && (!hasAfter || counts[i + 1][j] >= counts[i][j + 1])) {
      lines.push({ sign: '-', text: before[i], lineNumber: j });
      i++;
    } else {
      lines.push({ sign: '+', text: after[j], lineNumber: j + 1 });
      j++;
    }
  }

  return lines;
}

export const diffFile = (path) =>
  diffLines(
    workspace.committedFiles[path]?.split('\n') ?? [],
    workspace.files[path]?.split('\n') ?? [],
  );

export const changedLines = (path) => diffFile(path).filter((line) => line.sign !== ' ');

export function countChanges(path) {
  const lines = changedLines(path);
  const added = lines.filter((line) => line.sign === '+').length;

  return { added, removed: lines.length - added };
}

export function diffText(path) {
  if (!changedLines(path).length) return `No changes in ${path}\n`;

  return [
    `--- a/${path}`,
    `+++ b/${path}`,
    ...diffFile(path).map(({ sign, text }) => sign + text),
  ].join('\n');
}
