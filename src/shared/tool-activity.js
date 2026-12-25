import { createSignal } from './signal.js';

export const toolActivity = {
  agentMood: 'rest',
  isGraphPlaying: false,
};

export const agentMoodChanged = createSignal();
export const graphStepChanged = createSignal();
export const graphStopped = createSignal();

export function setAgentMood(mood) {
  toolActivity.agentMood = mood;
  agentMoodChanged.emit(mood);
}
