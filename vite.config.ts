import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import dts from 'vite-plugin-dts';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import preserveDirectives from 'rollup-preserve-directives';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

import { peerDependencies } from './package.json';
import storybookTest from '@storybook/addon-vitest/vitest-plugin';

const isStorybook =
  process.env.npm_lifecycle_event === 'dev:storybook' ||
  process.env.npm_lifecycle_event === 'build:storybook' ||
  process.argv.some((value) => value.includes('storybook'));
const isProduction = process.env.NODE_ENV === 'production';

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
export default defineConfig({
  plugins: [
    react(),
    ...(isStorybook ? [tailwindcss()] : []),
    ...(isStorybook
      ? []
      : [
          preserveDirectives(),
          dts({
            insertTypesEntry: isProduction,
            rollupTypes: isProduction,
            include: ['src/**/*'],
            exclude: ['src/**/*.stories.tsx', 'src/**/*.test.tsx', 'src/**/*.spec.tsx', 'src/foundations/**'],
          }),
        ]),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    minify: 'terser',
    cssMinify: 'esbuild',
    reportCompressedSize: true,
    emitAssets: true,
    sourcemap: true,
    emptyOutDir: true,
    lib: {
      entry: path.resolve(__dirname, 'src/index.ts'),
      name: 'index',
      cssFileName: 'index',
      fileName: (format, entry) => `${entry}.${format}.js`,
      formats: ['es', 'cjs'],
    },
    rollupOptions: {
      external: [
        'next',
        'next/image',
        'next/link',
        'react',
        'react-dom',
        'react-dom/client',
        'react/jsx-runtime',
        '@types/react',
        '@types/react-dom',
        ...Object.keys(peerDependencies),
      ],
      output: {
        // @fixme: https://github.com/vitejs/vite/issues/5174#issuecomment-1193414981
        //   but it currently not supported by library itself (needs a fix for import/export logic)
        preserveModules: true,
        preserveModulesRoot: 'src',
        exports: 'named',
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
        entryFileNames: (chunkInfo) => {
          if (chunkInfo.name.includes('node_modules')) {
            return chunkInfo.name.replace('node_modules', 'external') + '.[format].js';
          }

          return '[name].[format].js';
        },
      },
    },
  },
  test: {
    projects: [
      {
        extends: true,
        plugins: [
          // The plugin will run tests for the stories defined in your Storybook config
          // See options at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon#storybooktest
          storybookTest({
            configDir: path.join(__dirname, '.storybook'),
          }),
        ],
        test: {
          name: 'storybook',
          browser: {
            enabled: true,
            headless: true,
            provider: 'playwright',
            instances: [
              {
                browser: 'chromium',
              },
            ],
          },
          setupFiles: ['.storybook/vitest.setup.ts'],
        },
      },
    ],
  },
});
