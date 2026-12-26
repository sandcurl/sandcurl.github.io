import { parsePropertyLine } from '../../../shared/page/page-rules.js';
import { workspace } from '../../../shared/workspace/workspace.js';
import { findDefinition } from '../commands/editing-commands.js';

const STRING = /"[^"]*"/g;
const WORD = /\w+/g;
const TYPE_KEYWORD = /^import type\b/;

const DOM_MODULE = {
  Page: 'type Page',
  add: 'function add(...items: Node[]): void',
  logo: 'function logo(id: string): Node',
  paint: 'function paint(page: Page): void',
  sentence: 'function sentence(id: string): Node',
  type: 'function type(title: string): void',
};

function matchAt(line, column, pattern) {
  return [...line.matchAll(pattern)].find(
    ({ 0: text, index }) => column >= index && column < index + text.length,
  );
}

function describeProperty(name) {
  if (name === 'length') return { signature: '(property) String.length: number' };

  const property = parsePropertyLine(`${name}: `);
  if (!property) return null;

  const { type, description } = property.rule;
  return { signature: `(property) ${name}: ${type}`, description };
}

function describeLocal(lines, lineIndex, name) {
  const parameter = new RegExp(`function \\w+\\(.*\\b${name}: (\\w+)`);
  const loopVariable = new RegExp(`for \\(const ${name} of`);

  for (let index = lineIndex; index >= 0; index -= 1) {
    const [, type] = lines[index].match(parameter) ?? [];
    if (type) return { signature: `(parameter) ${name}: ${type}` };
    if (loopVariable.test(lines[index])) return { signature: `const ${name}: string` };
    if (/\bfunction\b/.test(lines[index])) return null;
  }

  return null;
}

function describeDeclaration(path, name) {
  const definition = findDefinition(name);
  if (!definition) return Object.hasOwn(DOM_MODULE, name) ? imported(DOM_MODULE[name], name) : null;

  const line = workspace.files[definition.path].split('\n')[definition.lineNumber - 1];
  const [declaration] = line.match(/function \w+(?:\([^)]*\))?|const \w+(?:: \w+)?/);
  const signature = declaration.startsWith('function') ? `${declaration}: void` : declaration;

  return definition.path === path ? { signature } : imported(signature, name);
}

const imported = (signature, name) => ({
  signature: `(alias) ${signature}`,
  importedName: name,
});

export function describeSymbol(path, lines, { lineIndex, column }) {
  const line = lines[lineIndex];
  const word = matchAt(line, column, WORD);
  if (!word || matchAt(line, column, STRING)) return null;

  const [name] = word;
  if (name === 'type' && TYPE_KEYWORD.test(line)) return null;
  if (line[word.index - 1] === '.') return describeProperty(name);

  return describeLocal(lines, lineIndex, name) ?? describeDeclaration(path, name);
}
