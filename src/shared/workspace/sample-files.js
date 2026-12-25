export const GRAPH_SOURCE = `import { add, logo, paint, sentence, type } from "./dom";
import { page } from "./page";

export function draw() {
  paint(page);
  headline(page.title);
  for (const id of page.order) {
    row(id);
  }
}

function headline(title: string) {
  if (title.length > 60) {
    shrink();
  }
  type(title);
}

function shrink() {
  page.size *= 0.8;
}

function row(id: string) {
  add(logo(id), sentence(id));
}
`;

export const README_SOURCE = `# This page

Everything you see on the right comes from \`src/page.ts\`.
Change a line there and the page changes with it.

\`src/draw.ts\` is the code that draws it.
`;
