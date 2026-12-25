import { highlight } from '../../../shared/code-editor/highlight.js';

export const removedLine = (line) => `<div class="r" data-s="−">${highlight(line) || ' '}</div>`;

export const addedLine = (line) => `<div class="g" data-s="+">${highlight(line) || ' '}</div>`;
