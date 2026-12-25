export const MODELS = [
  { label: 'Auto' },
  { label: 'DeepSeek V4.1 Flash Free' },
  { label: 'Claude Opus 5.5' },
  { label: 'Claude Sonnet 5.5' },
  { label: 'Claude Haiku 5.5' },
  { label: 'GPT-5' },
  { label: 'Local · qwen3-coder' },
];

export const REASONING_LEVELS = [
  { label: 'Auto' },
  { label: 'Low' },
  { label: 'Medium' },
  { label: 'High' },
  { label: 'Max' },
];

export const AGENTS = [
  { label: 'Auto', description: 'Picks what the task needs' },
  { label: 'Build', description: 'Writes code and runs commands' },
  { label: 'Plan', description: 'Reads and plans, never edits', isReadOnly: true },
  { label: 'Review', description: 'Reviews the diff and comments', isReadOnly: true },
];

export const PERMISSIONS = [
  { label: 'Ask first', description: 'Asks before every edit or command', asksFirst: true },
  { label: 'Auto-edit', description: 'Edits files, asks before commands' },
  { label: 'Full access', description: 'Never asks' },
];

export const defaultOptions = {
  model: 0,
  reasoning: 0,
  agent: 0,
  permissions: 1,
};
