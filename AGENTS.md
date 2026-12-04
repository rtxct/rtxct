# AGENTS.md

Reference guide for AI agents and developers working in the `rtxct` repository.

---

## 1. Project Overview

`rtxct` is a personal website / portfolio built with **SvelteKit 3**, **Svelte 5** (runes mode enforced globally), **Vite 8**, **TypeScript 6**, and **Bootstrap 5.3** (CSS utilities & dropdown primitives mapped to theme CSS custom properties). It features a custom theme-aware animated SVG cursor, dynamic JSON-based dark/light theming via CSS custom properties, bilingual localization (`en_US` / `pt_BR`), and a persistent global navigation bar with vertical theme and language selector dropdowns.

---

## 2. Tech Stack

Defined in `package.json`:

| Tool / Package | Version | Purpose |
| --- | --- | --- |
| `bootstrap` | `^5.3.9` | Utility classes and dropdown styles (`bootstrap.min.css` imported in `+layout.svelte`, themed via `--bs-*` overrides) |
| `svelte` | `^5.57.3` | UI framework (runes mode forced in `vite.config.ts`) |
| `@sveltejs/kit` | `^3.2.0` | App framework, routing, `$app/paths`, `$app/state` |
| `@sveltejs/vite-plugin-svelte` | `^7.3.1` | Svelte Vite integration |
| `@sveltejs/adapter-auto` | `^8.0.1` | Deployment adapter |
| `vite` | `^8.3.8` | Dev server & bundler |
| `typescript` | `^6.0.3` | Strict type checking (`strict: true` in `tsconfig.json`) |
| `svelte-check` | `^4.7.8` | Svelte + TypeScript diagnostics |
| `eslint` | `^10.15.0` | Linter (`recommendedTypeChecked` + `svelte/recommended`) |
| `eslint-plugin-svelte` | `^3.24.1` | Svelte-specific lint rules |
| `typescript-eslint` | `^8.72.2` | Type-checked TS linting |
| `prettier` | `^3.10.1` | Code formatter |
| `prettier-plugin-svelte` | `^4.1.1` | Svelte formatting support |

### Package Manager & Scripts

Always use **`yarn`** — **never `npm`**.

| Command | Action |
| --- | --- |
| `yarn dev` | Start Vite dev server |
| `yarn build` | Production build |
| `yarn preview` | Preview production build |
| `yarn check` | Run `svelte-kit sync && svelte-check --tsconfig ./tsconfig.json` |
| `yarn check:watch` | Watch mode for `svelte-check` |
| `yarn lint` | Run `prettier --check . && eslint .` |
| `yarn format` | Format repository with `prettier --write .` |

---

## 3. Directory Structure

```text
.
├── AGENTS.md                           # Project architecture, rules, and conventions
├── eslint.config.js                    # Flat ESLint config (JS, TS type-checked, Svelte, Prettier)
├── package.json                        # Scripts, dependencies, and #lib/* subpath imports
├── prettier.config.js                  # Tabs, single quotes, no trailing commas, printWidth 100
├── tsconfig.json                       # Extends $app/tsconfig with strict: true
├── vite.config.ts                      # Vite + SvelteKit config (forces runes: true outside node_modules)
├── modifications/                      # Per-change documentation logs ({modification-name}.md)
├── static/
│   └── fonts/
│       └── JetBrainsMonoNerdFont-Regular.ttf
└── src/
    ├── app.d.ts                        # SvelteKit App namespace types
    ├── app.html                        # HTML shell, font-face, --font-primary, full viewport & base bg
    ├── lib/
    │   ├── assets/
    │   │   ├── 404.svg                 # Error 404 artwork (`viewBox="0 0 248 115"`, stroke="currentColor")
    │   │   ├── 500.svg                 # Error 500 artwork (`viewBox="0 0 248 115"`, stroke="currentColor")
    │   │   ├── chevron.svg             # Reusable single chevron (`24x24`, stacked for double arrow)
    │   │   ├── close.svg               # Clear/close (`X`) icon (`24x24`)
    │   │   ├── favicon.svg             # App icon (`<>` chevrons)
    │   │   ├── follow.svg              # External link / follow icon (`24x24`)
    │   │   ├── github.svg              # GitHub emblem icon (`24x24`)
    │   │   ├── logo.svg                # Brand SVG logo (viewBox="0 0 385 130", stroke="currentColor")
    │   │   ├── moon.svg                # Dark theme moon icon (`24x24`)
    │   │   ├── palette.svg             # Generic fallback theme icon (`24x24`)
    │   │   ├── profiles/               # Theme-aware contact portraits (`profile-black.jpeg`, `profile-sepia.jpeg`, `profile-white.jpeg`)
    │   │   ├── project-1-axis.svg      # Project 1 telemetry chart axis layer (`180x68`)
    │   │   ├── project-1-chart.svg     # Project 1 telemetry chart accent line/nodes (`180x68`)
    │   │   ├── project-4-dots-accent.svg # Project 4 particle grid accent center dots (`180x68`)
    │   │   ├── project-4-dots-muted.svg  # Project 4 particle grid outer muted dots (`180x68`)
    │   │   ├── project-8-cursor.svg    # Project 8 cursor pointer layer (`180x68`)
    │   │   ├── project-8-trail.svg     # Project 8 dashed cursor trail layer (`180x68`)
    │   │   ├── search.svg              # Search magnifier icon (`24x24`)
    │   │   ├── sepia.svg               # Sepia theme open-book icon (`24x24`)
    │   │   ├── share.svg               # Share action icon (`24x24`)
    │   │   └── sun.svg                 # Light theme sun icon (`24x24`)
    │   ├── components/
    │   │   ├── body/
    │   │   │   ├── item/
    │   │   │   │   ├── item.svelte         # Reusable L-corner-bordered container
    │   │   │   │   ├── __logic/item-intro.ts
    │   │   │   │   └── __styles/           # item-frame.css, item-compact.css, item-animations.css
    │   │   │   ├── project/
    │   │   │   │   ├── project.svelte      # Shared reusable project card wrapper (`<Item compact>`)
    │   │   │   │   ├── __logic/project-types.ts
    │   │   │   │   └── __styles/           # project-card.css, project-preview.css, project-content.css
    │   │   │   └── scroll/
    │   │   │       ├── scroll.svelte       # Custom floating orb page scrollbar (hidden native bar)
    │   │   │       ├── __logic/            # scroll-metrics.ts, scroll-wander.ts
    │   │   │       └── __styles/           # scroll-hiding.css, scroll-orb.css
    │   │   ├── cursor/
    │   │   │   ├── cursor.svelte           # Custom animated "Bibata" SVG cursor
    │   │   │   ├── __logic/                # cursor-geometry.ts, cursor-engine.ts
    │   │   │   └── __styles/               # cursor-hiding.css, cursor-canvas.css
    │   │   ├── footer/
    │   │   │   ├── footer.svelte           # Global centered copyright footer (+ mobile Internals)
    │   │   │   ├── __logic/footer-year.ts
    │   │   │   └── __styles/               # footer-layout.css, footer-internals.css, footer-copy.css
    │   │   ├── header/
    │   │   │   ├── logo/                   # logo.svelte + __logic/logo-props.ts + __styles/logo-brand.css
    │   │   │   ├── nav-links/              # nav-links.svelte + __logic/(active-route,indicator).ts + __styles/
    │   │   │   ├── navbar/                 # navbar.svelte + __logic/ + __styles/ (keeps inline Internals)
    │   │   │   └── selectors/              # selectors.svelte + __logic/selector-options.ts + __styles/
    │   │   └── utils/
    │   │       ├── arrow/                  # arrow.svelte (`direction`) + __logic/arrow-types.ts + __styles/
    │   │       ├── button/                 # button.svelte + __logic/button-types.ts + __styles/
    │   │       ├── filter/                 # filter.svelte + __logic/filter-helpers.ts + __styles/
    │   │       ├── input/                  # input.svelte (`kind: 'input' | 'message'`) + __logic/ + __styles/
    │   │       ├── modal/                  # modal.svelte (`open`, `callback`, `onClose`) + __logic/ + __styles/
    │   │       └── selector/               # selector.svelte + __logic/ + __styles/
    │   ├── effects/
    │   │   ├── grid/
    │   │   │   ├── grid.svelte             # Global ambient dot-grid particle canvas
    │   │   │   ├── __logic/                # grid.ts, grid-palette.ts, grid-renderer.ts
    │   │   │   └── __styles/grid-canvas.css
    │   │   └── typing.svelte.ts            # Module-level per-slide live typewriter state & rAF ticker
    │   ├── locales/
    │   │   ├── en_US.locale.json       # English (US) translations
    │   │   └── pt_BR.locale.json       # Portuguese (BR) translations
    │   ├── themes/
    │   │   ├── dark.theme.json         # Dark theme palette
    │   │   ├── light.theme.json        # Light theme palette
    │   │   └── sepia.theme.json        # Sepia theme palette (default)
    │   ├── i18n.svelte.ts              # Reactive i18n state (`i18n.lang`, `i18n.t`, `i18n.locales`, `i18n.init()`)
    │   └── theme.svelte.ts             # Reactive theme state (glob-loaded themes, `DEFAULT_THEME_MODE = 'sepia'`, `isThemeMode()`, `theme.setMode()`, `theme.init()`)
    └── routes/
        ├── +error.svelte               # Global SvelteKit error boundary (`404` & `5xx` error views)
        ├── +layout.svelte              # Root layout importing __logic/{app-init,page-transition}.ts + __styles/{app-shell,page-transition}.css
        ├── +page.svelte                # Home route (`/`) importing __logic/ + __styles/
        ├── __logic/                    # app-init.ts, error-page.ts, page-transition.ts, home-carousel.ts, home-keyboard.ts
        ├── __styles/                   # app-shell.css, error-page.css, page-transition.css, home-stage.css, home-slide.css, home-arrows.css, home-dots.css
        ├── projects/
        │   ├── +page.svelte            # Projects route (`/projects`)
        │   ├── __components/
        │   │   └── project-{1..9}/     # Each: project-N.svelte + __logic/ + optional __styles/
        │   ├── __logic/                # projects-registry.ts, projects-filter.ts
        │   ├── __styles/               # projects-layout.css, projects-empty.css
        │   └── option/
        │       ├── __components/
        │       │   └── project-detail/ # Reusable project detail layout (`__logic/`, `__styles/`)
        │       └── project-1/          # `/projects/option/project-1` (+page.svelte + `__logic/`)
        └── contact/
            ├── +page.svelte            # Contact route (`/contact`)
            ├── __components/
            │   ├── form/               # form.svelte + __logic/contact-form.ts + __styles/contact-form.css
            │   ├── profile/            # profile.svelte + __logic/profile-image.ts + __styles/contact-profile.css (theme-aware circular backdrop)
            │   └── socials/            # socials.svelte + __logic/socials-links.ts + __styles/
            └── __styles/contact-layout.css
```

### Path Aliases

Configured in `package.json` under `"imports"`:
- `#lib` -> `./src/lib/index.js`
- `#lib/*` -> `./src/lib/*`

Always prefer `#lib/...` when importing from `src/lib/`.

---

## 4. Architecture & Logic

### 4.1 Global Shell (`src/app.html` & `src/routes/+layout.svelte`)

- `src/app.html` loads `JetBrains Mono Nerd Font` from `/fonts/JetBrainsMonoNerdFont-Regular.ttf`, binds `--font-primary`, and maps Bootstrap's global variables (`--bs-font-sans-serif`, `--bs-font-monospace`, `--bs-body-font-family`, `--bs-body-bg`, `--bs-body-color`, `--bs-border-color`, `--bs-link-color`, `--bs-link-hover-color`) to `--font-primary` and our `--color-*` theme variables.
- `html { min-height: 100dvh; background-color: var(--color-background-base); }` ensures the root `<html>` element always spans the full viewport height even on short or empty pages (preventing `:global(*) { cursor: none !important; }` from revealing the OS cursor below short content) and holds the base background behind `body`.
- `html body { background-color: transparent; }` overrides Bootstrap's `body` background so a live `div[data-theme-wave]` overlay (`position: fixed; inset: 0; z-index: -2; pointer-events: none;`) and `<Effect />` canvas (`z-index: -1`) can animate between `html`'s background and the foreground content (`color: var(--color-text-primary); transition: color 0.3s ease;`, disabled under `prefers-reduced-motion: reduce`), while `[data-theme-wave-surface]` elements use `isolation: isolate` + `div[data-theme-wave-fill]` (`z-index: -1`) to stay synced with the circular reveal above their own opaque background.
- `src/routes/+layout.svelte` imports `bootstrap/dist/css/bootstrap.min.css` (CSS only; no Bootstrap JS so SSR stays safe and Svelte 5 `$state` controls interactivity), initializes both theme and i18n on mount (`theme.init()`, `i18n.init()`), sets the favicon, renders `<Effect />`, `<Cursor />`, and `<Scroll />` globally, wraps `<Navbar />`, a flex-growing `.app-content.page-transition-stage` slot for `{@render children()}`, and `<Footer />` inside a full-height flex shell (`.app-shell { min-height: 100dvh; }`), and pairs `data-sveltekit-preload-code="viewport"` with instant `beforeNavigate` fade-out (`180ms`) + `visibility: hidden` double-rAF `onNavigate` fade-in (`240ms`) transitions (`__logic/page-transition.ts`, `__styles/page-transition.css`, instant under `prefers-reduced-motion: reduce`) while keeping global chrome persistent.

### 4.2 Theming (`src/lib/theme.svelte.ts` & `src/lib/themes/*.theme.json`)

- Automatically discovers and registers all `./themes/*.theme.json` files at build/module load time via Vite `import.meta.glob<{ default: ThemeDefinition }>('./themes/*.theme.json', { eager: true })`, keyed by each JSON's `mode` property (`export type ThemeMode = string`).
- Sets `DEFAULT_THEME_MODE = 'sepia'` and uses Svelte 5 `$state<ThemeMode>(resolveDefaultMode())` so new sessions start in Sepia mode (`sepia.theme.json`).
- Exposes `isThemeMode()` to validate persisted/external theme identifiers safely before applying variables.
- `theme.init()` runs in the browser, reading `localStorage.getItem('theme')` and restoring it only when `isThemeMode(saved)` is true, otherwise falling back to `resolveDefaultMode()` (`'sepia'`).
- `theme.modes` exposes `[...orderedModes]` (`sepia` first, remaining registered themes sorted alphabetically) for building selector menus; `selector-options.ts` maps `THEME_ICONS` (`palette.svg` fallback) and `formatFallbackThemeLabel()` for arbitrary future themes.
- Setting `theme.mode` cancels any active wave transition, calls `applyCssVars(themes[value].colors)`, and persists the selection to `localStorage`.
- `theme.setMode(value, origin?)` animates theme switches **asynchronously** without blocking DOM updates, live typing (`effects/typing.svelte.ts`), or the custom cursor: it preserves the previous `--color-background-base` on `<html>`, immediately scopes target `--color-*` variables onto any `[data-theme-immediate]` elements (`applyCssVars(..., el)` at `0ms`) so controls near the wave origin update in sync with the wave without waiting for the global swap, appends an `aria-hidden` `div[data-theme-wave]` (`z-index: -2`) painted with the target `background.base` alongside matching `div[data-theme-wave-fill]` overlays inside `[data-theme-wave-surface]` containers (with `origin` translated to element-local coordinates), animates `clipPath` via the Web Animations API (`Element.prototype.animate`) from `origin` to the farthest viewport corner (`900ms`, `cubic-bezier(0.4, 0, 0.2, 1)`), updates all non-base foreground/surface/accent CSS variables on `:root` after `200ms` (`skipBaseBackground = true`), and commits `--color-background-base`, clears inline overrides from `[data-theme-immediate]` (`clearCssVars`), and removes the wave overlays on `animation.finished` (handling rapid consecutive switches via `cancelActiveTransition()` and falling back cleanly to instant `theme.mode = value` when unsupported or under `prefers-reduced-motion: reduce`).
- `applyCssVars()` recursively flattens JSON keys from `colors` into `--color-<group>-<kebab-case-key>` properties on `document.documentElement.style` (e.g., `background.base` -> `--color-background-base`, `accent.tintStrong` -> `--color-accent-tint-strong`), supporting all tokens across `dark.theme.json`, `light.theme.json`, and `sepia.theme.json`.

### 4.3 Localization (`src/lib/i18n.svelte.ts` & `src/lib/locales/*.locale.json`)

- `i18n.svelte.ts` imports `./locales/en_US.locale.json` and `./locales/pt_BR.locale.json` and tracks `currentLang = $state<LocaleCode>('en')` (`export type LocaleCode = keyof typeof dictionaries`).
- Exposes:
  - `i18n.lang` (getter/setter; persists to `localStorage.getItem('lang')` and updates `document.documentElement.lang`).
  - `i18n.t` (returns the active dictionary).
  - `i18n.locales` (returns `{ code, abbreviation }[]` derived from each locale JSON's top-level `"abbreviation"` field, e.g. `"EN"`, `"BR"`).
  - `i18n.init()` (restores saved `'lang'` from `localStorage` if valid or syncs `document.documentElement.lang`).
- Locale JSON files include a top-level `"abbreviation"` plus the **component structure** (`{ "abbreviation": "EN", "navbar": { ... } }`), keeping identical key paths in both `en_US.locale.json` and `pt_BR.locale.json`.

### 4.4 Custom Cursor (`src/lib/components/cursor/cursor.svelte`)

- Modularized with `__logic/cursor-geometry.ts` (vertex math & rounded polygon path generation), `__logic/cursor-engine.ts` (`shouldDisableCursor`, `isInteractiveTarget`, `startCursorAnimation`), `__styles/cursor-hiding.css` (`* { cursor: none !important; }`), and `__styles/cursor-canvas.css`.
- Disabled automatically on `(pointer: coarse)` or `(prefers-reduced-motion: reduce)` (falling back to `cursor: auto !important` and hiding `.cursor-canvas`).
- Tracks `mousemove`, `mousedown`, `mouseup`, and `mouseover` (detecting interactive targets via `target?.closest('button, a, [role="button"], input, select, textarea')`).
- Animates a 4-vertex rounded polygon (`noseTip`, `rightWingPos`, `backNotch`, `leftWingPos`) via `requestAnimationFrame` with angle interpolation (`lerpAngle`), wing inertia, and stretch clamping (`clampOffset`).
- Uses `* { cursor: none !important; }` in `cursor-hiding.css` to hide the native cursor across all elements while rendering `.cursor-canvas` at `z-index: 9999`.
- Uses **only theme CSS variables**:
  - Default gradient (`#bibata-ice-fill`): `--color-text-primary` to `color-mix(in srgb, var(--color-text-primary) 82%, var(--color-text-secondary))`.
  - Hover gradient (`#bibata-ice-hover`): `--color-text-primary` across `0%–45%`, transitioning at `100%` to `color-mix(in srgb, var(--color-text-primary) 40%, var(--color-accent-primary))` so only a subtle corner highlight picks up the accent color on interactive hover.
  - Stroke & drop shadow: `--color-background-base` (default), `--color-text-on-accent` (hover), and `color-mix(in srgb, var(--color-background-recessed) 45%, transparent)` for the shadow.

### 4.5 Header, Nav Components & Selectors (`src/lib/components/header/*`, `src/lib/components/utils/selector/`, `src/lib/components/utils/arrow/`)

- `src/lib/components/utils/arrow/arrow.svelte` is a reusable double-chevron icon component (`direction: 'up' | 'down' | 'left' | 'right'`, `size`, `animated`, `class`) with extracted `__logic/arrow-types.ts`, `__styles/arrow-direction.css`, and `__styles/arrow-cascade.css` driving the staggered opacity cascade animation (reused across the mobile navbar drawer toggle and home carousel side arrows).
- `src/lib/components/utils/selector/selector.svelte` is a generic reusable single-selector component (`generics="T extends string"`) with extracted `__logic/` (`selector-types.ts`, `selector-position.ts`) and `__styles/` (`selector-trigger.css`, `selector-menu.css`). It captures trigger center coordinates on selection, handles outside-click/`Escape` dismissal, overrides Bootstrap's `--bs-dropdown-*` vars with `--color-*` theme vars, and renders crisp circular triggers.
- `src/lib/components/header/logo/logo.svelte` isolates the home `#lib/assets/logo.svg` CSS alpha-mask brand link (`centered?: boolean`, `onclick?: () => void`) with `__logic/logo-props.ts` and `__styles/logo-brand.css`.
- `src/lib/components/header/nav-links/nav-links.svelte` isolates the `Home`, `Projects`, `Contact` navigation links for both desktop (`variant = 'desktop'`, with measured `.nav-indicator` tracked by `__logic/active-route.ts` and `__logic/indicator.ts`) and mobile (`variant = 'mobile'`, 2-column centered grid).
- `src/lib/components/header/selectors/selectors.svelte` groups both theme and language `<Selector>` instances inside `data-theme-immediate` with `scope: 'desktop' | 'mobile'` (`__logic/selector-options.ts`, `__styles/selectors.css`).
- `src/lib/components/header/navbar/navbar.svelte` (`__logic/`: `scroll-state.ts`, `mobile-drawer.ts`, `menu-state.ts`; `__styles/`: `header-shell.css`, `internals-button.css`, `mobile-drawer.css`) pins sticky desktop/tablet (`>= 768px`) and mobile (`< 768px`) bars (`position: sticky; top: 0; z-index: 100;`, `.scrolled` `68%` `--color-background-base` + `blur(6px)`), composing `<Logo />`, `<NavLinks />`, `<Selectors />`, inline `Internals`, and `<Arrow />`. On mobile (`< 768px`), `.mobile-header` reserves its closed height in flow while `.mobile-header-bar` is absolutely positioned so opening the drawer overlays page content with the frosted backdrop rather than pushing content down. All visible text and `aria-label` strings come from `i18n.t.navbar`.

### 4.6 Reusable Body Item, Project Wrapper, Custom Scroll & Home Carousel (`src/lib/components/body/*`, `src/lib/effects/typing.svelte.ts`, `src/routes/+page.svelte`)

- `src/lib/components/body/item/item.svelte` (`__logic/item-intro.ts`, `__styles/`: `item-frame.css`, `item-compact.css`, `item-animations.css`) draws L-shaped `--color-text-primary` corner borders around `.body-item-content` with `compact?: boolean` grid support, delayed post-load intro fade-in, and diagonal outward hover motion.
- `src/lib/components/body/project/project.svelte` (`__logic/project-types.ts`, `__styles/`: `project-card.css`, `project-preview.css`, `project-content.css`) wraps `<Item compact>` around a reusable card surface accepting `title`, `category`, `description`, `tags`, optional `preview` / `titleAccessory` snippets, and `showRule` / `ruleTone`.
- `src/lib/components/body/scroll/scroll.svelte` (`__logic/`: `scroll-metrics.ts`, `scroll-wander.ts`; `__styles/`: `scroll-hiding.css`, `scroll-orb.css`) hides native scrollbars across desktop and mobile viewports and renders a global floating `26px` theme-aware orb (smaller than the `36px` selector triggers, with zero track bar) when a page is scrollable; gently wanders within `ORB_WANDER_RADIUS`, tracks vertical scroll targets through frame-rate-independent rAF exponential damping (`ORB_FOLLOW_SPEED`), and supports direct pointer dragging and keyboard scroll navigation.
- `src/lib/effects/typing.svelte.ts` manages per-slide live typewriter state keyed by `slide.id` at module scope in a single `requestAnimationFrame` loop.
- `src/routes/+page.svelte` (modularized with `src/routes/__logic/` `home-carousel.ts` + `home-keyboard.ts` and `src/routes/__styles/` `home-stage.css`, `home-slide.css`, `home-arrows.css`, `home-dots.css`) composes `<Item>`, layout-locked live typing (`.slide-shell` with `background-color: var(--color-background-base)` and `data-theme-wave-surface`), Skip button, `<Arrow direction="left" | "right" />`, and bottom pagination dots across desktop, tablet, and compressed portrait mobile breakpoints.

### 4.7 Global Particle Background Effect (`src/lib/effects/grid/grid.svelte`)

- Modularized with `__logic/` (`grid.ts`, `grid-palette.ts`, `grid-renderer.ts`) and `__styles/grid-canvas.css`.
- Rendered globally in `src/routes/+layout.svelte` (`<Effect />`) on an `aria-hidden`, `pointer-events: none` HiDPI `<canvas class="effect-canvas">` at `z-index: -1` (layered above `div[data-theme-wave]` at `z-index: -2` and behind foreground page content and `<Cursor />`), disabled under `prefers-reduced-motion: reduce`.
- Renders a viewport-centered dot grid (`GRID_SPACING = 76px`, `4px`–`10px` local sinusoidal wander), shrinking dots near the pointer (`0.32x` radius / `0.35x` alpha inside `110px`–`170px` `circleRadius`) with an asymmetric `~1.78x` outer halo, synced dynamically to `--color-*` variables via `MutationObserver`.

### 4.8 Global Footer (`src/lib/components/footer/footer.svelte`)

- Modularized with `__logic/footer-year.ts` and `__styles/` (`footer-layout.css`, `footer-internals.css`, `footer-copy.css`).
- Rendered globally at the bottom of `.app-shell` in `src/routes/+layout.svelte`, displaying mobile-only `.footer-internals` above centered localized `© {year} rtxct` copyright copy.

### 4.9 Reusable Filter & Projects Route (`src/lib/components/utils/filter/`, `src/routes/projects/`)

- `src/lib/components/utils/filter/filter.svelte` (`__logic/filter-helpers.ts`, `__styles/`: `filter-field.css`, `filter-clear.css`) provides a reusable bindable search input with search icon and clear button.
- `src/routes/projects/__components/project-1/` through `project-9/` each isolate `<Project>` composition plus their own `__logic/` data/config and `__styles/` preview rules (`project-1.svelte` links to `/projects/option/project-1`).
- `src/routes/projects/+page.svelte` (`__logic/`: `projects-registry.ts`, `projects-filter.ts`; `__styles/`: `projects-layout.css`, `projects-empty.css`) mounts `<Filter>` above a responsive 3/2/1-column grid of `project-1`..`project-9`.
- `src/routes/projects/option/__components/project-detail/project-detail.svelte` (`__logic/project-actions.ts`, `__styles/`: `project-detail-layout.css`, `project-detail-actions.css`, `project-detail-content.css`) implements the centered project detail header (left `<Arrow direction="left" />` back to `/projects`, center `<h1>` + `github.svg` `<Selector showAllOptions>` where `share` copies the GitHub repo URL to clipboard and `follow` confirms via `<Modal>` before redirecting), top/bottom copy paragraphs, and an empty 16:9 `<Item>` media frame (`src/routes/projects/option/project-1/+page.svelte` renders Project 1).

### 4.10 Reusable Button, Input & Contact Route (`src/lib/components/utils/button/`, `src/lib/components/utils/input/`, `src/routes/contact/`)

- `src/lib/components/utils/button/button.svelte` (`__logic/button-types.ts`, `__styles/`: `button-base.css`, `button-variants.css`) provides `default` and `primary` theme-aware action/submit buttons.
- `src/lib/components/utils/input/input.svelte` (`__logic/input-types.ts`, `__styles/`: `input-label.css`, `input-control.css`) provides a reusable typed form field (`kind: 'input' | 'message'`, `inputType`, `labelAlign: 'left' | 'right'`, bindable `value`).
- `src/routes/contact/__components/socials/socials.svelte` (`__logic/socials-links.ts`, `__styles/`: `socials-card.css`, `socials-list.css`) isolates `<Item compact>` with mock LinkedIn/GitHub entries and a bottom WhatsApp `<Button>`.
- `src/routes/contact/__components/form/form.svelte` (`__logic/contact-form.ts`, `__styles/contact-form.css`) isolates `<Input kind="input">` (`Name`, `Contact`), `<Input kind="message">` (`Message`), and submit `<Button variant="primary">` as a UI-only mock form.
- `src/routes/contact/__components/profile/profile.svelte` (`__logic/profile-image.ts`, `__styles/contact-profile.css`) switches smoothly between `#lib/assets/profiles/profile-sepia.jpeg`, `profile-black.jpeg`, and `profile-white.jpeg` based on `theme.mode` inside a centered circular backdrop behind the contact panels.
- `src/routes/contact/+page.svelte` (`__styles/contact-layout.css`) arranges `<Profile />`, `<Socials />`, and `<Form />` in an isolated stacking context with a responsive 2-column / 1-column mobile grid.

### 4.11 Error Pages (`src/routes/+error.svelte`)

- Modularized with `src/routes/__logic/error-page.ts` (`resolveErrorVariant`, `isServerErrorStatus`, `getErrorArtworkUrl`) and `src/routes/__styles/error-page.css`.
- Reads `page.status` from `$app/state`: renders the centered `404` view (`Where are you going?`, `404.svg`, `There is nothing to see here.`) when `status === 404`, and renders the `500` view (`Oops`, `Something went wrong...`, `500.svg`, `Try again later.`) for any `500–599` status range (and as a fallback for other unexpected error statuses).
- Renders `#lib/assets/404.svg` and `#lib/assets/500.svg` (`aspect-ratio: 248 / 115`) via CSS `mask` + `background-color: var(--color-text-primary)` inside the persistent `<Navbar />` / `<Footer />` shell with full `en_US` / `pt_BR` localization under `i18n.t.error`.

---

## 5. Business Rules & Coding Conventions

1. **Use `yarn`, never `npm`**: Run all installs, checks, lints, and builds with `yarn`.
2. **Theme colors only — zero hardcoded colors**:
   - Never hardcode hex (`#...`), `rgb(...)`, `rgba(...)`, or `hsl(...)` colors in components or routes.
   - Always reference `--color-*` CSS variables from the theme JSONs (use `color-mix(in srgb, var(--color-...) X%, ...)` when creating translucent or blended shades).
   - If a new semantic color is needed, add it consistently to **both** `src/lib/themes/dark.theme.json` and `src/lib/themes/light.theme.json`.
3. **Locale JSONs for all text — zero hardcoded UI strings**:
   - Never hardcode user-facing copy, button labels, `aria-label`, or `title` text in components.
   - Add strings to **both** `src/lib/locales/en_US.locale.json` and `src/lib/locales/pt_BR.locale.json` structured by component/page name (e.g., `"navbar": { ... }`) and access them via `i18n.t`.
4. **Reuse assets from `#lib/assets/`**:
   - Store all static SVG icons and artwork as `.svg` files in `src/lib/assets/` (with explicit `width` and `height` matching `viewBox`) and import them via `#lib/assets/...` instead of authoring inline `<svg>` markup in `.svelte` templates (the only exception is the real-time procedural `<svg class="cursor-canvas">` in `cursor.svelte`).
   - For theme-colored SVGs (`currentColor` or `var(--color-*)`), render with CSS `mask` + `background-color` (layering stacked `<span>` elements when multiple theme tones are needed) rather than `{@html ...}` (which triggers `svelte/no-at-html-tags`) or `<img>` (which ignores parent CSS `color`).
5. **Svelte 5 & SvelteKit 3 strictness**:
   - Runes mode is forced on all workspace files (`$state`, `$derived`, `$effect`, `$props`).
   - Use `$app/state` (`page`), not legacy `$app/stores`.
   - Always pass internal link targets through `resolve(...)` from `$app/paths` (`svelte/no-navigation-without-resolve` and strict `ResolveArgs<T>` require static/valid routes).
   - Never use `{@html}`, never omit `{#each}` keys, and keep ESLint (`recommendedTypeChecked` + `svelte/recommended`) and `svelte-check` clean.
6. **Code formatting (`prettier.config.js`)**:
   - Tabs (`useTabs: true`), single quotes (`singleQuote: true`), no trailing commas (`trailingComma: 'none'`), `printWidth: 100`.
7. **Mandatory modification logs (`modifications/`)**:
   - **Every modification** to the repository MUST create a new Markdown file inside `modifications/` named `{modification-name}.md` (kebab-case, descriptive of the change).
   - Never overwrite unrelated modification logs; each change gets its own file.
   - Use this structure in every `modifications/{modification-name}.md`:
     - `# {Modification Title}`
     - `## Summary / What Was Done`
     - `## Why`
     - `## Technologies Used`
     - `## Files Changed` (table or list with exact paths and action: Created / Modified / Deleted)
     - `## Code Details` (key snippets, CSS variables, types, or architectural notes)
     - `## Verification` (exact checks/commands run and their results)
