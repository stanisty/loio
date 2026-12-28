# Loio UI kit: standalone copy

A copy of the `@lawrina/ui-kit` package that installs, builds and runs Storybook on its own: no monorepo, no Nx, no company npm registry.

- Source: `packages/@lawrina/ui-kit` at commit `9dc1eb2a9` (branch `release/10.5`, exported 2026-12-10). The package itself was last changed in commit `082b09c18` (2026-12-08).
- Stack: React 18, TypeScript 5.8, Vite 7, Tailwind CSS 4, Storybook 9, Radix UI.
- Contents: 77 component folders (39 atoms, 10 molecules, 28 organisms), 101 icons, 105 stories, plus Foundations token pages.
- Published Storybook: [https://stanisty.github.io/loio/](https://stanisty.github.io/loio/).
- Full list of stories, components and theme files: [INVENTORY.md](INVENTORY.md).
- Orientation for an AI agent working in this folder: [CLAUDE.md](CLAUDE.md). Claude Code loads it by itself when started here.

## Requirements

- Node 22.x. `22.17.0` is pinned in `.nvmrc` and in the `volta` key of `package.json`.
- npm 10.x.
- Network access to `registry.npmjs.org` for the install. Nothing else is needed: every package comes from the public registry.

## Quick start

Install the exact dependency tree from the lockfile:

```bash
npm ci
```

Run Storybook at http://localhost:6006:

```bash
npm run dev:storybook
```

Build the library into `dist/`:

```bash
npm run build
```

## Scripts

| Script | What it does | Outside the monorepo |
| --- | --- | --- |
| `npm run dev:storybook` | Storybook dev server on port 6006 | Works. All stories render. |
| `npm run build` | Library build into `dist/`: ES and CJS modules, types, CSS | Works. |
| `npm run dev` | The same build in watch mode (`--mode dev`) | Works. |
| `npm run lint` | ESLint | Works, no errors. |
| `npm run build:storybook` | Static Storybook into `storybook-static/` | Works on its own, with Tailwind, Geist, and relative asset URLs for GitHub Pages. |

### Running Storybook

- Start the dev server with `npm run dev:storybook`. Tailwind is enabled for both `dev:storybook` and `build:storybook`.
- Another port: `npm run dev:storybook -- -p 6007`.
- No browser window and no prompts: `npm run dev:storybook -- --ci`.
- Storybook sends anonymous usage telemetry by default. Turn it off with the environment variable `STORYBOOK_DISABLE_TELEMETRY=1`.
- One story on its own page, without the Storybook UI: `http://localhost:6006/iframe.html?id=<story id>&viewMode=story`. Story ids are in [INVENTORY.md](INVENTORY.md) and in `http://localhost:6006/index.json`.

### What the build produces

- `dist/index.es.js` and `dist/index.cjs.js`: the entry points. Every source module is emitted as its own file beside them, and bundled dependencies go to `dist/external/`.
- `dist/index.d.ts`: type declarations rolled into one file.
- `dist/index.css`: Tailwind 4 source, not browser-ready CSS. It still contains `@theme`, `@utility` and `@apply`, so the consuming application has to compile it with Tailwind 4. `package.json` exports it as `@lawrina/ui-kit/styles`.
- `next`, `react`, `react-dom`, `react-dropzone` and `yup` are peer dependencies and are not bundled.
- The library CSS does not load the Geist font. The `@font-face` rules are only in `src/styles/storybook.css`; a consuming application supplies the font itself.

## Differences from the monorepo copy

Everything not listed here is byte-identical to the package at the commit above.

| File | Change | Reason |
| --- | --- | --- |
| `project.json` | Removed | Nx project definition. It points at monorepo scripts. |
| `.npmrc` | The `registry=` line is gone | It pointed at the company registry. |
| `.prettierrc.cjs` | The shared options are written out in the file | The original loaded them from the monorepo package `@lawrina/dev-configs`. Same options. |
| `package.json` | Every dependency is pinned to the exact version the monorepo lockfile resolves for the kit | Ranges would let a later install drift from the tested tree. |
| `package.json` | `@radix-ui/react-separator` `1.1.7` added to `dependencies` | `src/components/atoms/separator/separator.tsx:3` imports it, but the package never declared it. In the monorepo it resolves from the shared root `node_modules`. |
| `package.json` | `terser` `5.43.1` added to `devDependencies` | `vite.config.ts:36` sets `minify: 'terser'`, and Vite does not ship terser. Also undeclared, also resolved from the shared root `node_modules`. |
| `package.json` | `next` `14.2.35`, `react` `18.3.1`, `react-dom` `18.3.1`, `react-dropzone` `12.1.0`, `yup` `1.7.0` added to `devDependencies` | They are peer dependencies. In the monorepo the applications provide them. They stay listed under `peerDependencies` too. |
| `package.json` | `date-fns` `2.28.0` changed to `4.1.0` | The manifest says `2.28.0`, but the monorepo lockfile installs `4.1.0` inside the kit's own `node_modules`, so `4.1.0` is what the kit is built with there. Two source files import `date-fns`. |
| `package.json` | `overrides` with `@radix-ui/react-focus-scope` `1.1.16` | Copied from the monorepo root `package.json`, where it keeps a single copy of the focus scope installed. With two copies, menus inside a `Sheet` break. |
| `package-lock.json` | New file | Built from the monorepo lockfile: its 960 packages carry the same versions and integrity hashes as there, laid out for a single package and pointed at the public registry. npm lists 6 more entries for modules bundled inside one of those packages. |
| `.storybook/main.ts` | `viteFinal` adds `define: { "process.env": {} }` | Fixes 21 stories that crash in the Storybook dev server with `process is not defined`. See below. |
| `src/components/atoms/typography/typography.stories.tsx:30` | `key={row}` added to the `<li>` | Fixes the Typography story, which crashes with `Rendered more hooks than during the previous render`. See below. |
| `README.md` | Replaced | The original was the untouched Vite template text. |
| `CLAUDE.md`, `INVENTORY.md` | New files | Handoff notes. |

### The two Storybook fixes

Both problems exist in the monorepo as well: its own Storybook renders 41 of the 63 stories. They are fixed here because the point of this copy is a Storybook that can be looked at.

1. `process is not defined`, 21 stories. Several components reach `next/image` through the barrel files (`index.ts`), and `next/image` reads `process.env` while its module loads. Vite does not define `process` in the browser during development. The stories that fail do not render a Next.js image; they only import a file that imports one. The `define` entry gives the page an empty `process.env`.
2. `Rendered more hooks than during the previous render`, Typography story. The list items had no React `key`. React reports that with a warning, and while it builds the component stack for the warning (`describeNativeComponentFrame`) it calls the story's wrapper a second time, in the middle of the first call. Storybook 9.0.17 keeps hook state per decorator (`jsxDecorator` here) and does not survive the nested call. Adding the `key` removes the warning and with it the crash.

The monorepo Storybook has the same config and the same story file, so the same two edits should fix it there. That was not tried.

## What was verified

On macOS (arm64), Node 22.17.0, npm 10.9.2, in a folder outside the monorepo:

- `npm ci` with an empty npm cache: 861 packages installed, all fetched from `registry.npmjs.org`, no errors. `npm ls --all` reports no missing or invalid packages.
- `npm run build`: succeeds. Compared with a build of the same commit made inside the monorepo: of 1571 output files (source maps and `index.d.ts` not compared), 1568 are identical once the folder that holds nested dependencies is normalised. The other three differ only in the local variable names the minifier picked.
- `npm run dev`: first watch build succeeds.
- `npm run lint`: no errors or warnings.
- `npm run dev:storybook`: all 63 stories render without an error, all 33 generated docs pages load with every story block rendered, the Storybook UI loads, the Geist font loads. The 41 stories that also render in the monorepo Storybook were compared with it element by element at 1280x800: same DOM, same layout boxes, same values for 56 computed style properties.
- The archive this folder was shipped in was unpacked into an empty folder, and `npm ci`, `npm run build`, `npm run lint` and a Storybook start were run from there.

Not verified: Linux and Windows installs, the Vitest story tests configured in `vite.config.ts` (no npm script runs them, and they need a Playwright browser), and the type declarations against the monorepo build.

## GitHub Pages

Pushes to `main` run `.github/workflows/deploy-storybook.yml`: `npm ci`, `npm run build:storybook`, then deploy `storybook-static/` to [https://stanisty.github.io/loio/](https://stanisty.github.io/loio/).

The static build uses relative asset URLs, so the same `storybook-static/` folder works at `/` and under `/loio/`. Local placeholder images for the four `/next-assets/...` paths live in `public/` and are rewritten for the Pages subpath.

## Known gaps

- Some stories load pictures from the internet: the avatar stories from `github.com`, the three card stories from `signaturely.com`. Without network access those pictures do not load.
- There is one theme. No dark mode tokens exist.
- Letter spacing is computed per text size and weight, and for some pairs the rule is invalid CSS, so the text inherits its spacing. [CLAUDE.md](CLAUDE.md) has the details, along with two color names that are declared twice.
- The browser console shows React warnings for a few icons that use dashed SVG attribute names and for an `img` that receives a boolean `fill`. Rendering is not affected.
