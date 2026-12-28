# UI kit: notes for an AI agent

This folder is a standalone copy of the `@lawrina/ui-kit` React design system (Loio product). It exists so that its Storybook can be run locally and the design system can be rebuilt in Figma from the code and the rendered stories. [README.md](README.md) explains how the copy differs from the original and what was verified. [INVENTORY.md](INVENTORY.md) lists every story, component folder and theme file.

Everything below was checked against this folder. Statements about behaviour were observed in the running Storybook.

## Commands

| Task | Command |
| --- | --- |
| Install | `npm ci` |
| Storybook | `STORYBOOK_DISABLE_TELEMETRY=1 npm run dev:storybook -- --ci` |
| Library build | `npm run build` |
| Static Storybook | `npm run build:storybook` |
| Lint | `npm run lint` |

- Node 22.x and npm 10.x (the `engines` field of `package.json`).
- Use `npm ci`, not `npm install`. The lockfile is the tested dependency tree.
- Storybook is a long-running server on http://localhost:6006. It is ready when `http://localhost:6006/index.json` answers with status 200. `--ci` stops it from opening a browser. Add `-p <port>` after `--ci` for another port.
- Start the dev server with `npm run dev:storybook`. `npm run build:storybook` writes a styled static site to `storybook-static/`, including Tailwind and the Geist font. That static output is what GitHub Pages serves at `https://stanisty.github.io/loio/`.

## Where things are

| What | Where |
| --- | --- |
| Design tokens | `src/styles/theme/*.css` |
| Library stylesheet | `src/index.css` |
| Storybook stylesheet | `src/styles/storybook.css` |
| Font files | `src/assets/Geist[wght].ttf`, `src/assets/Geist-Italic[wght].ttf` |
| Components | `src/components/atoms`, `src/components/molecules`, `src/components/organisms` |
| Icons | `src/icons/*.tsx`, one icon per file |
| Stories | `*.stories.tsx` beside the component |
| Class merge helper `cn()` | `src/lib/utils.ts` |
| Storybook config | `.storybook/main.ts`, `.storybook/preview.tsx` |
| Public exports | `src/index.ts` |

## Tokens

Tokens are CSS custom properties declared in Tailwind 4 `@theme inline` blocks in `src/styles/theme`. The variable name is the token name, and Tailwind derives the utility class from it: `--color-dark-800` gives `bg-dark-800`, `text-dark-800`, `border-dark-800`; `--radius-md` gives `rounded-md`; `--shadow-sm-1` gives `shadow-sm-1`; `--blur-md` gives `blur-md` and `backdrop-blur-md`.

Read token values from the CSS files, not from the page. With `@theme inline` the utility classes carry the literal values, and the served stylesheet does not contain every variable (`--radius-md`, for example, is absent), so `getComputedStyle(document.documentElement)` does not return every token.

### Colors

- `colors.css` holds 218 names. Two of them, `--color-roles-dune-alabaster-1` and `--color-roles-dune-alabaster-2`, are declared twice with the same color, which makes 220 declarations.
- Values are literals: 201 hex, 18 `hsl()`, 1 `oklch()`. 88 of the hex values have eight digits, and 19 of those carry real transparency. No color refers to another variable, so the code has no alias layer.
- The names fall into palette scales (`--color-dark-*`, `--color-grey-*`, `--color-paper-*`, `--color-black-*`, `--color-white-*` and others), 85 role colors (`--color-roles-*`), status colors (`--color-waiting-*`, `--color-signed-*`, `--color-self-signed-*`, `--color-in-progress-*`, `--color-declined-*`, `--color-expired-*`, `--color-revoked-*`, `--color-filled-*`), `--color-system-*`, and the four base names `--color-background`, `--color-foreground`, `--color-border`, `--color-ring`.
- There is one theme. No dark mode variables or `dark:` classes exist. Components named or styled "dark" or "black" are variants, not a theme.
- Tailwind's stock palette is still present underneath. 19 kit names reuse a stock name and replace its value: `red-100`, `red-600`, `orange-100`, `orange-400`, `orange-500`, `orange-600`, `yellow-300`, `yellow-400`, `yellow-500`, `green-100`, `green-600`, `emerald-200`, `sky-100`, `sky-200`, `sky-300`, `blue-100`, `blue-200`, `rose-100`, `rose-200`. The kit's grey scale is spelled `grey`; `gray` is Tailwind's.
- Components use a few colors that `colors.css` does not define. Stock Tailwind: `white` (`bg-white`, `text-white`, `border-white`), `border-gray-300` (`src/components/atoms/button/variants.ts:38`), `text-green-500` and `text-gray-500` (`src/components/atoms/loader/variants.ts:15`), `bg-blue-600` and `border-blue-600` (`src/components/molecules/responsive-dropdown/components/responsive-dropdown-checkbox-item.tsx:33`). Written inline: `border-[#ef938d]` (`src/components/atoms/combobox/combobox.tsx:46`) and `text-[#137300]` (`src/components/organisms/dynamic-sections/comparison/components/receipt-item/receipt-item.tsx:145`).
- Three files still carry shadcn/ui color classes that have no token here and generate no CSS: `bg-popover`, `bg-accent`, `bg-muted`, `text-muted-foreground`, `text-accent-foreground`. That is 11 uses, in `src/components/molecules/calendar/calendar.tsx`, `src/components/atoms/navigation-menu/navigation-menu.tsx` and `src/components/atoms/button-group/button-group.tsx`.

### Typography

- Family token: `--font-main: 'Geist', 'Geist_Fallback'`, class `font-main`. Geist is a variable font, and the weights are not the usual hundreds: thin 240, extralight 280, light 320, normal 360, regular 420, medium 480, semibold 540, bold 600, extrabold 640, black 780. The weight classes (`font-medium` and so on) set both `font-weight` and `font-variation-settings: 'wght' <value>`. Component source uses `font-medium` 58 times, `font-semibold` 37, `font-regular` 31, `font-normal` 17 and `font-bold` 2.
- Sizes: `--text-*` is the font size and `--leading-*` the line height. Size / line height in rem: `2xs` 0.5 / 0.5, `1.5xs` 0.625 / 0.75, `xs` 0.75 / 1, `sm` 0.875 / 1.25, `base` 1 / 1.5, `xl` 1.25 / 1.75, `2xl` 1.5 / 2, `3xl` 1.875 / 2.25, `4xl` 2.25 / 2.5, `5xl` 3 / 3, `6xl` 3.75 / 3.75, `7xl` 4.5 / 4.5, `8xl` 6 / 6, `9xl` 8 / 8. Two more line heights exist: `--leading-4.5xl` 2.75 and `--leading-7.25xl` 4.75. In the file the dot is escaped (`--text-1\.5xs`).
- The kit declares no `--text-base` (the 1rem is Tailwind's) and no `lg` size. `text-lg`, used 7 times, is Tailwind's stock class: 1.125rem.
- Text classes: `fonts.css` defines its own rules (`@utility`) for `text-2xs`, `text-1.5xs`, `text-xs`, `text-sm`, `text-base`, `text-xl`, `text-2xl`, `text-3xl`, and for the large sizes under hyphenated names: `text-4-xl` (line height 2.75rem), `text-5-xl` (line height 3.75rem), `text-6-xl` (line height 4.75rem). Each sets font size, line height and letter spacing. Component source uses `text-sm` 77 times, `text-xs` 39, `text-base` 34, `text-2xl` 12, `text-3xl` 10, `text-xl` 9, `text-4-xl` 9, `text-lg` 7, `text-1.5xs` 3, `text-5-xl` 2, `text-2xs` 1.
- Letter spacing is not a token. Those rules compute it: `letter-spacing: calc(var(--ls-base) + var(--ls-weight-mod))`. The size rule sets `--ls-base` and one modifier per weight (`--ls-medium-mod` and so on), and the weight class on the same element picks the modifier. `text-5-xl` is the exception with a fixed `-1.2px`.
- Where a size has no modifier for a weight (`text-xs` with `font-black`, for example), the declaration is invalid and the element inherits its letter spacing. The story `components-atoms-typography--basic` renders 8 sizes in 7 weights: the 47 pairs that have a modifier compute to base plus modifier, the other 9 inherit.
- In Storybook the inherited letter spacing is -0.005rem (-0.08px). `src/styles/storybook.css` sets it on the top-level elements, and the library stylesheet `src/index.css` does not. Text without one of the kit's size classes shows that value in Storybook too.

### Other tokens

- Radii, `radiuses.css`: `--radius-xs` 0.125rem, `xs-2` 0.25rem, `sm` 0.375rem, `md` 0.5rem, `lg` 0.625rem, `2lg` 0.75rem, `xl` 0.875rem, `2xl` 1rem, `3xl` 1.5rem, `4xl` 2rem.
- Shadows, `shadows.css`, values in px: `2xs`, `xs`, `sm-1`, `sm-2`, `md-1`, `md-2`, `lg-1`, `lg-2`, `xl-1`, `xl-2`, `2xl`, `drop-light`, `focus-dark`.
- Blurs, `blurs.css`: `xs` 4px, `sm` 8px, `md` 12px, `lg` 16px, `xl` 24px, `2xl` 40px, `3xl` 64px.
- Spacing has no tokens. Components use Tailwind's default scale, where one unit is 0.25rem. Component source also has 60 class names with an arbitrary length in square brackets.
- Breakpoints, `breakpoints.css`. Tailwind's default breakpoints are removed (`--breakpoint-*: initial`). The kit is desktop-first: components use the `max-*` variants below (471 uses), each of which applies while the viewport is narrower than its width. The one stock prefix left in the source, `md:` at `src/components/atoms/navigation-menu/navigation-menu.tsx:14`, generates no CSS. Widths are declared in rem: `max-2xs` 23.375rem (374px), `max-xs` 30rem (480px), `max-sm` 50rem (800px), `max-md` 64rem (1024px), `max-2md` 72rem (1152px), `max-lg` 80rem (1280px), `max-xl` 90rem (1440px), `max-2xl` 105rem (1680px), `max-3xl` 120rem (1920px), `max-4xl` 135rem (2160px), `max-5xl` 150rem (2400px), `max-6xl` 164.5rem (2632px).
- `animations.css`: keyframes `text-gradient` and `image-scroll`, the gradient text classes `text-gradient-blue-pink` and `text-gradient-blue-pink-purple`, and `animate-image-scroll`.
- `containers.css` and `sizes.css` hold plain utility classes (`container-*` widths, sidebar and viewport helpers), not tokens. `sizes.css` also sets three `:root` variables: `--sidebar` 15rem, `--vvh` 100svh, `--kb-safe-area` 0px.
- No stylesheet overrides the root font size, so 1rem is 16px.

## Components

- Layout of a component folder: `<name>.tsx`, `index.ts`, optionally `<name>.stories.tsx`, `variants.ts`, and a `components/` folder for sub-parts. Example: `src/components/atoms/button`.
- 21 of the 39 atom folders import a Radix UI package (`@radix-ui/react-*`). The setup follows shadcn/ui conventions (`components.json`).
- Variants are defined in code with `tv()` from `tailwind-variants` (11 files) or `cva()` from `class-variance-authority` (13 files). `src/components/atoms/button/variants.ts` is a complete example: 13 variants, 8 sizes, defaults. The code is the authoritative list of variants. The Button story Controls now list every variant and size from that file.
- Base styles hang on the class `tailwind` (`@layer base` in the stylesheets): the element that has it gets the background and text color, and its direct children get the font, the border color and the focus ring. Storybook adds the class to `<body>` in `.storybook/preview.tsx`.
- 77 component folders, all with stories. Foundations pages under `src/foundations` document colors, typography, radiuses, shadows, blurs and sizes.

## Storybook

- 105 stories in 83 story files, 70 generated docs pages, no MDX pages. The live list is `http://localhost:6006/index.json`: `entries` maps each id to an object with `type` (`story` or `docs`), `title`, `name`, `importPath` and `tags`.
- One story on a bare page: `http://localhost:6006/iframe.html?id=<story id>&viewMode=story`. Docs page: `http://localhost:6006/iframe.html?id=<docs id>&viewMode=docs`. Inside the Storybook UI: `http://localhost:6006/?path=/story/<story id>`.
- The story page has no padding around the component (`src/styles/storybook.css` resets it). Foundations stories set `layout: 'fullscreen'`.
- Args can be set in the URL: `...&viewMode=story&args=variant:destructive;size:lg`. A value that is not in the story's `argTypes.options` is dropped without an error.
- No story shows an open overlay when it loads. The Dialog, Sheet, Popover, Tooltip and HoverCard stories render a single trigger element; the panel is not in the page until the component is opened.
- Viewport presets in `.storybook/preview.tsx`: 360, 624, 625, 1024 and 1366 pixels wide.
- Storybook loads `src/styles/storybook.css`, not `src/index.css`. The two differ: the Storybook file declares the Geist `@font-face` rules and adds `tracking-[-0.005rem]` to the base rule; the library file adds `font-variation-settings` to headings, the `scrollbar-hidden` class and the `user-select-highlight` variant.
- The avatar stories load images from `github.com` and the three card stories from `signaturely.com`. Without network access those images are missing.
- The console shows React warnings about SVG attribute names in a few icons and about a boolean `fill` on an `img`. They do not change what is rendered.

## Icons

101 icon files in `src/icons`, one component per file. `src/icons/index.ts` exports 100 of them; `loader-feathers.tsx` is imported directly by the document card. The story `icons-all-icons--all-icons` renders every exported icon with its export name. Icons take the standard `<svg>` props plus `color` (`src/icons/types.ts`): 91 default to `currentColor`, 8 to a fixed dark color, and `ai.tsx` and `sparkles-gradient.tsx` do not use `color`. Seven component files also import icons from `lucide-react`.

## Not in this folder

- The original web-app images under `/next-assets/` that four organisms reference (`cta-banner.tsx:17`, `cta.tsx:76`, `secure-trusted.tsx:22`, `promo.tsx:59`). Storybook serves local placeholder files from `public/next-assets/` at those same paths.
- The applications that use the kit, and any page built from it.
