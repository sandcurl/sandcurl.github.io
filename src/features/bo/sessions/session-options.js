import { html, query, queryAll } from '../../../shared/dom.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { AGENTS, MODELS, PERMISSIONS, REASONING_LEVELS } from '../agent/agent-options.js';
import { closeButton, showCard, showChoices } from '../overlays/overlays.js';
import { renderSegments } from '../settings/segments.js';
import { sessions } from './sessions.js';

const BUDGET = 50;
const STARTING_CONTEXT = 1.2;
const CONTEXT_PER_DOLLAR = 20;

const CHOICES = {
  model: MODELS,
  reasoning: REASONING_LEVELS,
  permissions: PERMISSIONS,
};

const renderChoice = (label, option, selectedIndex) => html`
  <div>
    <span>${label}</span>
    <button class="bsel" data-k="${option}">
      <span>${CHOICES[option][selectedIndex].label}</span>
      ${icons.chevronDown}
    </button>
  </div>
`;

function renderOptions(options) {
  const agentNames = AGENTS.map((agent) => agent.label);

  return html`
    ${renderChoice('Model', 'model', options.model)}
    ${renderChoice('Reasoning', 'reasoning', options.reasoning)}
    <div>
      <span>Agent</span>
      ${renderSegments(agentNames, options.agent, 'agents')}
    </div>
    ${renderChoice('Permissions', 'permissions', options.permissions)}
  `;
}

export function showSessionOptions(opener) {
  const { cost, options } = sessions.active;
  const context = STARTING_CONTEXT + cost * CONTEXT_PER_DOLLAR;

  const card = showCard(
    opener,
    html`
      <header><b>Session</b>${closeButton}</header>
      <div class="srows"></div>
      <footer>
        <span>Context ${context.toFixed(1)}%</span>
        <progress max="100" value="${context}"></progress>
        <span>$${cost.toFixed(2)} of $${BUDGET}</span>
      </footer>
    `,
    'bsession',
  );
  if (!card) return;

  const setOption = (option, index) => {
    options[option] = index;
    showOptions();
  };

  function showOptions() {
    const rows = query('.srows', card);
    rows.innerHTML = renderOptions(options);

    queryAll('.agents button', rows).forEach((button, index) => {
      button.title = AGENTS[index].description;
      button.onclick = () => setOption('agent', index);
    });

    queryAll('[data-k]', rows).forEach((button) => {
      const option = button.dataset.k;

      button.onclick = () =>
        showChoices(button, CHOICES[option], options[option], (index) => setOption(option, index));
    });
  }

  showOptions();
}
