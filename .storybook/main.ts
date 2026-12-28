import type { StorybookConfig } from '@storybook/react-vite';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// @see: https://storybook.js.org/docs/faq#how-do-i-fix-module-resolution-in-special-environments
const getAbsolutePath = (packageName: string): string => {
  const _require = typeof require === 'undefined' ? import.meta : require;

  return path
    .dirname(_require.resolve(path.join(packageName, 'package.json')))
    .replace(/^file:\/\//, '');
};

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  staticDirs: ['../public'],
  addons: [
    getAbsolutePath('@storybook/addon-docs'),
    getAbsolutePath('@storybook/addon-a11y'),
    getAbsolutePath('@storybook/addon-vitest'),
  ],
  framework: {
    name: getAbsolutePath('@storybook/react-vite'),
    options: {},
  },
  viteFinal: (viteConfig, { configType }) => {
    return {
      ...viteConfig,
      // Relative asset URLs so the static build works at `/` and under GitHub Pages `/loio/`.
      base: configType === 'PRODUCTION' ? './' : viteConfig.base,
      define: { ...viteConfig.define, 'process.env': {} },
      resolve: {
        ...viteConfig.resolve,
        alias: {
          ...(viteConfig.resolve?.alias ?? {}),
          '@': path.resolve(dirname, '../src'),
          'next/image': path.resolve(dirname, './next-image-shim.ts'),
        },
      },
    };
  },
};

export default config;
