import { icons } from '../../../shared/pierre-icons/pierre-icons.js';
import { closeMenu, showMenu } from '../overlays/overlays.js';
import { enabledSkills } from '../skills/kit.js';
import { messageForm, messageInput } from '../window/window.js';

const COMMAND_IN_PROGRESS = /^\/\S*$/;

export function updateSkillMenu(onSelect) {
  closeMenu();
  if (!COMMAND_IN_PROGRESS.test(messageInput.value)) return;

  const searchText = messageInput.value.slice(1).toLowerCase();
  const skills = enabledSkills().filter((skill) => skill.name.includes(searchText));
  if (!skills.length) return;

  const items = skills.map(({ name, when }) => ({
    label: `/${name}`,
    description: when,
    icon: icons.skill,
    run: () => onSelect(`/${name} `),
  }));

  showMenu(messageForm, ['Skills', ...items], { opensUpwards: true });
}
