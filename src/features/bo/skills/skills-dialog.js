import { escapeHtml, html, query, queryAll } from '../../../shared/dom.js';
import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { closeButton, closeOverlays, showDialog } from '../overlays/overlays.js';
import { boWindow } from '../window/window.js';
import { isNameTaken, kit } from './kit.js';

const KINDS = {
  agent: { heading: 'Agents', icon: icons.agent },
  skill: { heading: 'Skills', icon: icons.skill },
};

const dialogMarkup = html`
  <aside>
    <header><b>Agents and skills</b></header>
    <label class="find">
      ${icons.search}
      <input aria-label="Search agents and skills" placeholder="Search" autocomplete="off">
    </label>
    <div class="klist"></div>
  </aside>
  <div class="kform"></div>
`;

const emptyFormMarkup = html`
  <header><i></i>${closeButton}</header>
  <p class="none">Pick an agent or skill, or make a new one.</p>
`;

const createDraft = (kind) => ({
  kind,
  name: '',
  when: '',
  text: '',
  isEnabled: true,
});

function renderListItem(item, isSelected) {
  const classes = [isSelected && 'sel', !item.isEnabled && 'offed'];

  return html`
    <button data-i="${kit.items.indexOf(item)}" class="${classes.filter(Boolean).join(' ')}">
      ${KINDS[item.kind].icon}
      <span>${escapeHtml(item.name)}<small>${escapeHtml(item.when)}</small></span>
    </button>
  `;
}

function renderKind(kind, searchText, selectedItem) {
  const items = kit.items
    .filter((item) => item.kind === kind)
    .filter((item) => item.name.toLowerCase().includes(searchText));

  const rows = items.map((item) => renderListItem(item, item === selectedItem));

  return html`
    <p>
      ${KINDS[kind].heading}
      <button class="ib" data-new="${kind}" aria-label="New ${kind}">${icons.plus}</button>
    </p>
    ${rows.length ? rows : '<small class="no">Nothing matches</small>'}
  `;
}

const renderDraftActions = ({ kind }) => html`
  <button class="rbtn drop">Discard</button>
  <button class="rbtn hi make" disabled>Create ${kind}</button>
`;

function renderItemActions({ name, isEnabled }) {
  const safeName = escapeHtml(name);

  return html`
    <button
      class="toggle"
      role="switch"
      aria-checked="${String(isEnabled)}"
      aria-label="Use ${safeName}"
    ></button>
    <button class="ib del" aria-label="Delete ${safeName}" title="Delete">${icons.trash}</button>
  `;
}

function renderForm(item, isDraft) {
  const name = escapeHtml(item.name);

  return html`
    <header>
      ${KINDS[item.kind].icon}
      <b>${name || `New ${item.kind}`}</b>
      <i class="saved"></i>
      ${isDraft ? renderDraftActions(item) : renderItemActions(item)}
      ${closeButton}
    </header>
    <div>
      <b>General</b>
      <small>What it is called and when it gets picked</small>
      <div class="two">
        <label>
          Name
          <input class="field" name="name" value="${name}">
          <small>You call it with /${name || 'name'}</small>
        </label>
        <label>
          When to use
          <input class="field" name="when" value="${escapeHtml(item.when)}">
          <small>Requests are matched against this line</small>
        </label>
      </div>
    </div>
    <div>
      <b>Instructions</b>
      <small>What the ${item.kind} should do. Sent at the start of every run</small>
      <textarea class="field" name="text" aria-label="Instructions" rows="7">
        ${escapeHtml(item.text)}
      </textarea>
    </div>
  `;
}

function openSkillsDialog() {
  const dialog = showDialog('Agents and skills', 'bkit', dialogMarkup);
  const searchInput = query('.find input', dialog);
  const list = query('.klist', dialog);
  const form = query('.kform', dialog);

  let selectedItem = kit.items[0];
  let draft = null;

  const select = (item) => {
    draft = null;
    selectedItem = item;
    showList();
    showForm();
  };

  const startDraft = (kind) => {
    selectedItem = null;
    draft = createDraft(kind);
    showList();
    showForm();
    query('input', form).focus();
  };

  function showList() {
    const searchText = searchInput.value.toLowerCase();

    list.innerHTML = Object.keys(KINDS)
      .map((kind) => renderKind(kind, searchText, selectedItem))
      .join('');

    queryAll('[data-i]', list).forEach((button) => {
      button.onclick = () => select(kit.items[button.dataset.i]);
    });

    queryAll('[data-new]', list).forEach((button) => {
      button.onclick = () => startDraft(button.dataset.new);
    });
  }

  function connectDraftActions() {
    query('.drop', form).onclick = () => select(kit.items[0]);

    query('.make', form).onclick = () => {
      kit.items.push(draft);
      select(draft);
    };
  }

  function connectItemActions(item) {
    const toggle = query('.toggle', form);

    toggle.onclick = () => {
      item.isEnabled = !item.isEnabled;
      toggle.setAttribute('aria-checked', String(item.isEnabled));
      showList();
    };

    query('.del', form).onclick = () => {
      kit.items = kit.items.filter((candidate) => candidate !== item);
      select(kit.items[0]);
    };
  }

  function showName(item, nameField) {
    const isTaken = draft !== null && isNameTaken(item.name);
    const hint = query('small', nameField.parentNode);

    query('header b', form).textContent = item.name || `New ${item.kind}`;
    hint.textContent = isTaken
      ? `/${item.name} already exists`
      : `You call it with /${item.name || 'name'}`;

    if (draft) query('.make', form).disabled = !item.name || isTaken;
  }

  function updateItem(item, field) {
    const isName = field.name === 'name';
    const value = isName ? field.value.trim().replace(/\s+/g, '-') : field.value;
    const isInvalidName = isName && (!value || isNameTaken(value, item));

    if (isInvalidName && !draft) return;

    item[field.name] = value;
    if (isName) showName(item, field);
    if (draft) return;

    query('.saved', form).innerHTML = `${icons.check}Saved`;
    showList();
  }

  function showForm() {
    const item = draft ?? selectedItem;

    form.innerHTML = item ? renderForm(item, draft !== null) : emptyFormMarkup;
    query('[data-shut]', form).onclick = closeOverlays;
    if (!item) return;

    queryAll('.field', form).forEach((field) => {
      field.oninput = () => updateItem(item, field);
    });

    if (draft) connectDraftActions();
    else connectItemActions(item);
  }

  searchInput.oninput = showList;
  showList();
  showForm();
}

query('.bcube-btn', boWindow).onclick = openSkillsDialog;
