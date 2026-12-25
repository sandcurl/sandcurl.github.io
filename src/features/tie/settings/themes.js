const TOKEN_VARIABLES = ['--k', '--s', '--n', '--f', '--o', '--y', '--c'];

export const THEMES = {
  auto: ['#66d9ef', '#e6db74', '#ae81ff', '#a6e22e', '#f92672', '#66d9ef', '#75715e'],
  dracula: ['#ff79c6', '#f1fa8c', '#bd93f9', '#50fa7b', '#ff79c6', '#8be9fd', '#6272a4'],
  nord: ['#81a1c1', '#a3be8c', '#b48ead', '#88c0d0', '#81a1c1', '#8fbcbb', '#616e88'],
  'github-dark': ['#ff7b72', '#a5d6ff', '#79c0ff', '#d2a8ff', '#ff7b72', '#ffa657', '#8b949e'],
  gruvbox: ['#fb4934', '#b8bb26', '#d3869b', '#8ec07c', '#fe8019', '#fabd2f', '#928374'],
};

export const applyTheme = (element, theme) =>
  TOKEN_VARIABLES.forEach((variable, index) =>
    element.style.setProperty(variable, THEMES[theme][index]),
  );
