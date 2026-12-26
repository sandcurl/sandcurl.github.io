import { workspace } from '../workspace/workspace.js';

const NO_PROBLEMS = new Map();

/** Line index to { message, start, end }, where start and end are columns. */
export const pageProblems = new Map();

export const problemsIn = (path) => (path === workspace.pagePath ? pageProblems : NO_PROBLEMS);
