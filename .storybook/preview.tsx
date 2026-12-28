import type { Preview } from '@storybook/react-vite';

import '../src/styles/storybook.css';
import { PreviewFrame } from './preview-frame';
import { lightTheme } from './theme';

const preview: Preview = {
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Storybook color theme',
      defaultValue: 'light',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'light', title: 'Light', icon: 'sun' },
          { value: 'dark', title: 'Dark', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    theme: 'light',
  },
  decorators: [
    (Story, context) => (
      <PreviewFrame theme={context.globals.theme === 'dark' ? 'dark' : 'light'}>
        <Story />
      </PreviewFrame>
    ),
  ],
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    docs: {
      theme: lightTheme,
    },
    layout: 'padded',
    options: {
      storySort: {
        order: [
          'Getting Started',
          ['Introduction', 'Brand'],
          'Foundations',
          ['Colors', 'Typography', 'Spacing & Motion', 'Radiuses', 'Shadows', 'Blurs & Sizes', 'Icons'],
          'Components',
          ['Atoms', 'Molecules', 'Organisms'],
          'Patterns',
          ['Landing', 'Dynamic Sections'],
        ],
      },
    },
    viewport: {
      viewports: {
        mobile: {
          name: 'Mobile',
          styles: {
            width: '360px',
            height: '667px',
          },
        },
        mobileMax: {
          name: 'Mobile max',
          styles: {
            width: '624px',
            height: '667px',
          },
        },
        tabletMin: {
          name: 'Tablet min',
          styles: {
            width: '625px',
            height: '800px',
          },
        },
        tabletMax: {
          name: 'Tablet max',
          styles: {
            width: '1024px',
            height: '800px',
          },
        },
        tablet: {
          name: 'Desktop',
          styles: {
            width: '1366px',
            height: '766px',
          },
        },
      },
    },
    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo',
    },
  },
};

export default preview;
