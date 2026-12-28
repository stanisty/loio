import { addons } from 'storybook/manager-api';

import { darkTheme, lightTheme } from './theme';

const applyTheme = (themeName: string | undefined) => {
  document.documentElement.dataset.theme = themeName === 'dark' ? 'dark' : 'light';
  addons.setConfig({
    theme: themeName === 'dark' ? darkTheme : lightTheme,
    sidebar: {
      showRoots: true,
    },
    toolbar: {
      title: { hidden: false },
    },
  });
};

applyTheme('light');

addons.register('loio/theme-sync', () => {
  const channel = addons.getChannel();
  channel.on('globalsUpdated', ({ globals }: { globals?: { theme?: string } }) => {
    applyTheme(globals?.theme);
  });
});
