import { create } from 'storybook/theming';

const fontBase = '"Geist", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
const fontCode = 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace';

export const lightTheme = create({
  base: 'light',
  brandTitle: 'Loio Design System',
  brandUrl: './?path=/story/getting-started-introduction--introduction',
  brandImage: './loio-wordmark.svg',
  brandTarget: '_self',

  colorPrimary: '#0A0A0A',
  colorSecondary: '#D8EF75',

  appBg: '#FFFFFF',
  appContentBg: '#FFFFFF',
  appPreviewBg: '#FFFFFF',
  appBorderColor: '#EBEBEB',
  appBorderRadius: 8,

  textColor: '#0A0A0A',
  textInverseColor: '#FFFFFF',
  textMutedColor: '#666666',

  barTextColor: '#666666',
  barSelectedColor: '#0A0A0A',
  barHoverColor: '#0A0A0A',
  barBg: '#FFFFFF',

  inputBg: '#FFFFFF',
  inputBorder: '#EBEBEB',
  inputTextColor: '#0A0A0A',
  inputBorderRadius: 8,

  fontBase,
  fontCode,
});

export const darkTheme = create({
  base: 'dark',
  brandTitle: 'Loio Design System',
  brandUrl: './?path=/story/getting-started-introduction--introduction',
  brandImage: './loio-wordmark.svg',
  brandTarget: '_self',

  colorPrimary: '#D8EF75',
  colorSecondary: '#D8EF75',

  appBg: '#0A0A0B',
  appContentBg: '#0A0A0B',
  appPreviewBg: '#0A0A0B',
  appBorderColor: '#2A2A2E',
  appBorderRadius: 8,

  textColor: '#F4F4F5',
  textInverseColor: '#0A0A0B',
  textMutedColor: '#A1A1AA',

  barTextColor: '#A1A1AA',
  barSelectedColor: '#F4F4F5',
  barHoverColor: '#FFFFFF',
  barBg: '#141416',

  inputBg: '#141416',
  inputBorder: '#2A2A2E',
  inputTextColor: '#F4F4F5',
  inputBorderRadius: 8,

  fontBase,
  fontCode,
});
