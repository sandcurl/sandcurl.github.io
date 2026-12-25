export const kit = {
  items: [
    {
      kind: 'agent',
      name: 'reviewer',
      when: 'Reviews diffs the way the team does',
      text: [
        'Review like the team does: bugs first, then naming.',
        'Quote the line for every comment.',
        'Never block on style alone.',
      ].join('\n'),
      isEnabled: true,
    },
    {
      kind: 'agent',
      name: 'tester',
      when: 'Writes the tests and runs them',
      text: 'Every change needs a test.',
      isEnabled: true,
    },
    {
      kind: 'skill',
      name: 'dark',
      when: 'Use when the page should be dark',
      text: 'make it dark',
      isEnabled: true,
    },
    {
      kind: 'skill',
      name: 'light',
      when: 'Use when the page should be light',
      text: 'make it light',
      isEnabled: true,
    },
    {
      kind: 'skill',
      name: 'bo-first',
      when: 'Use when Bo should lead the list',
      text: 'put Bo first',
      isEnabled: true,
    },
    {
      kind: 'skill',
      name: 'bigger',
      when: 'Use when the headline is too small',
      text: 'make the headline bigger',
      isEnabled: true,
    },
    {
      kind: 'skill',
      name: 'reset',
      when: 'Use to put the page back',
      text: 'reset the page',
      isEnabled: true,
    },
  ],
};

export const isNameTaken = (name, exceptItem) =>
  kit.items.some((item) => item !== exceptItem && item.name === name);

export const findEnabledItem = (name) =>
  kit.items.find((item) => item.isEnabled && item.name === name);

export const enabledSkills = () =>
  kit.items.filter((item) => item.isEnabled && item.kind === 'skill');
