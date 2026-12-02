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
    │   │   ├── favicon.svg             # App icon (`<>` chevrons)
    │   │   └── logo.svg                # Brand SVG logo (viewBox="0 0 385 130", stroke="currentColor")
    │   ├── components/
    │   │   ├── cursor.svelte           # Custom animated "Bibata" SVG cursor & global cursor hiding
    │   │   └── header/
    │   │       ├── navbar.svelte       # Global header navigation bar
    │   │       └── selector.svelte     # Reusable circular button + vertical dropdown selector
    │   ├── locales/
    │   │   ├── en_US.locale.json       # English (US) translations
    │   │   └── pt_BR.locale.json       # Portuguese (BR) translations
    │   ├── themes/
    │   │   ├── dark.theme.json         # Dark theme palette
    │   │   └── light.theme.json        # Light theme palette
    │   ├── i18n.svelte.ts              # Reactive i18n state (`i18n.lang`, `i18n.t`, `i18n.locales`, `i18n.init()`)
    │   └── theme.svelte.ts             # Reactive theme state (`theme.mode`, `theme.modes`, `theme.toggle()`, `theme.init()`)
    └── routes/
        ├── +layout.svelte              # Root layout: theme.init(), <Cursor />, <Navbar />, {@render children()}
        ├── +page.svelte                # Home route (`/`)
        ├── projects/
        │   └── +page.svelte            # Projects route (`/projects`)
        └── contact/
            └── +page.svelte            # Contact route (`/contact`)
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
- `html { min-height: 100dvh; }` ensures the root `<html>` element always spans the full viewport height even on short or empty pages. Without this, `:global(*) { cursor: none !important; }` in `cursor.svelte` only hides the native OS cursor inside `<html>`'s box, causing both the native cursor and custom SVG cursor to appear below short content.
- `html, body` sets `background-color: var(--color-background-base);` and `color: var(--color-text-primary);` globally across all routes.
- `src/app.html` also defines `::view-transition-*` rules for `root` (disabling default cross-fades so `theme.setMode` drives a crisp circular `clip-path` wipe) and `custom-cursor` (keeping the SVG cursor above the transition layer), plus `html[data-theme-transitioning]` to temporarily disable CSS transitions while capturing the new-theme snapshot.
- `src/routes/+layout.svelte` imports `bootstrap/dist/css/bootstrap.min.css` (CSS only; no Bootstrap JS so SSR stays safe and Svelte 5 `$state` controls interactivity), initializes both theme and i18n on mount (`theme.init()`, `i18n.init()`), sets the favicon, and renders `<Cursor />` and `<Navbar />` globally above `{@render children()}`.

### 4.2 Theming (`src/lib/theme.svelte.ts` & `src/lib/themes/*.theme.json`)

- Uses Svelte 5 `$state<ThemeMode>('dark')` where `export type ThemeMode = keyof typeof themes` (`'dark' | 'light'`).
- `theme.init()` runs in the browser, reading `localStorage.getItem('theme')` or falling back to `window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'`.
- `theme.modes` exposes `Object.keys(themes) as ThemeMode[]` for building selector menus.
- Setting `theme.mode` (or calling `theme.toggle()`) calls `applyCssVars(themes[value].colors)` and persists the selection to `localStorage`.
- `theme.setMode(value, origin?)` animates theme switches using `document.startViewTransition` and a `clipPath` circle expanding from `origin` (e.g. the theme selector button center) to the farthest viewport corner (`900ms`, `cubic-bezier(0.4, 0, 0.2, 1)`), falling back cleanly to instant `theme.mode = value` when unsupported or under `prefers-reduced-motion: reduce`.
- `applyCssVars()` recursively flattens JSON keys from `colors` into `--color-<group>-<kebab-case-key>` properties on `document.documentElement.style`:

| CSS Variable | Dark Value (`dark.theme.json`) | Light Value (`light.theme.json`) |
| --- | --- | --- |
| `--color-background-base` | `#0A0C0A` | `#F7F9F7` |
| `--color-background-surface` | `#111511` | `#FFFFFF` |
| `--color-background-recessed` | `#000000` | `#EDF1ED` |
| `--color-border-subtle` | `#1F291F` | `#D3DDD3` |
| `--color-text-primary` | `#E4E8E4` | `#111411` |
| `--color-text-secondary` | `#94A194` | `#4F5B4F` |
| `--color-text-on-accent` | `#000000` | `#FFFFFF` |
| `--color-accent-primary` | `#00FF41` | `#007A1F` |
| `--color-accent-emphasis` | `#008F11` | `#004D13` |
| `--color-accent-tint` | `rgba(0, 255, 65, 0.10)` | `rgba(0, 122, 31, 0.08)` |

### 4.3 Localization (`src/lib/i18n.svelte.ts` & `src/lib/locales/*.locale.json`)

- `i18n.svelte.ts` imports `./locales/en_US.locale.json` and `./locales/pt_BR.locale.json` and tracks `currentLang = $state<LocaleCode>('en')` (`export type LocaleCode = keyof typeof dictionaries`).
- Exposes:
  - `i18n.lang` (getter/setter; persists to `localStorage.getItem('lang')` and updates `document.documentElement.lang`).
  - `i18n.t` (returns the active dictionary).
  - `i18n.locales` (returns `{ code, abbreviation }[]` derived from each locale JSON's top-level `"abbreviation"` field, e.g. `"EN"`, `"BR"`).
  - `i18n.init()` (restores saved `'lang'` from `localStorage` if valid or syncs `document.documentElement.lang`).
- Locale JSON files include a top-level `"abbreviation"` plus the **component structure** (`{ "abbreviation": "EN", "navbar": { ... } }`), keeping identical key paths in both `en_US.locale.json` and `pt_BR.locale.json`.

### 4.4 Custom Cursor (`src/lib/components/cursor.svelte`)

- Disabled automatically on `(pointer: coarse)` or `(prefers-reduced-motion: reduce)` (falling back to `cursor: auto !important` and hiding `.cursor-canvas`).
- Tracks `mousemove`, `mousedown`, `mouseup`, and `mouseover` (detecting interactive targets via `target?.closest('button, a, [role="button"], input, select, textarea')`).
- Animates a 4-vertex rounded polygon (`noseTip`, `rightWingPos`, `backNotch`, `leftWingPos`) via `requestAnimationFrame` with angle interpolation (`lerpAngle`), wing inertia, and stretch clamping (`clampOffset`).
- Uses `:global(*) { cursor: none !important; }` to hide the native cursor across all elements, and sets `view-transition-name: custom-cursor;` on `.cursor-canvas` so it remains layered above root theme transitions.
- Uses **only theme CSS variables**:
  - Default gradient (`#bibata-ice-fill`): `--color-text-primary` to `color-mix(in srgb, var(--color-text-primary) 82%, var(--color-text-secondary))`.
  - Hover gradient (`#bibata-ice-hover`): `--color-text-primary` across `0%–45%`, transitioning at `100%` to `color-mix(in srgb, var(--color-text-primary) 40%, var(--color-accent-primary))` so only a subtle corner highlight picks up the accent color on interactive hover.
  - Stroke & drop shadow: `--color-background-base` (default), `--color-text-on-accent` (hover), and `color-mix(in srgb, var(--color-background-recessed) 45%, transparent)` for the shadow.

### 4.5 Navbar & Header Selector (`src/lib/components/header/navbar.svelte`, `selector.svelte`)

- `selector.svelte` is a generic reusable single-selector component (`generics="T extends string"`) consisting of one circular trigger button (`.selector-trigger`) and one vertical Bootstrap dropdown menu (`.dropdown-menu.selector-menu`) that automatically filters out the currently selected `value`:
  - Exports `SelectorOption<T>` (`{ value: T; label: string }`) and `SelectorOrigin` (`{ x: number; y: number }`), and accepts `options`, `value`, `onSelect(value, origin?)`, `ariaLabel`, optional `open` / `onToggle` (controlled or uncontrolled), optional `title`, and optional `trigger` / `option` snippets.
  - Captures the trigger button's center coordinates (`getBoundingClientRect()`) on selection and passes them as `origin` to `onSelect`, handles outside-click and `Escape` dismissal via `<svelte:window>`, renders `.selector-trigger` as a crisp `2.25rem × 2.25rem` circle (`border-radius: 50%`, `appearance: none`), overrides Bootstrap's `--bs-dropdown-*` CSS variables strictly with `--color-*` theme variables, and scales triggers (`1.08` hover / `0.94` active) and dropdown items (`1.04` hover / `0.96` active) with `prefers-reduced-motion` support.
- `navbar.svelte` uses a 3-column CSS grid (`.site-header`, `grid-template-columns: 1fr auto 1fr; align-items: center;`) alongside Bootstrap layout utilities (`w-100`, `d-flex`, `d-inline-flex`, `align-items-center`, `gap-*`, `mx-auto`, `border-0`, `bg-transparent`, `text-decoration-none`). Custom grid/link classes use `.site-header` and `.site-nav-link` to avoid colliding with Bootstrap's `.navbar` / `.nav-link` classes:
  1. **Left**: Home link (`resolve('/')`) displaying `#lib/assets/logo.svg` via CSS alpha `mask` (`-webkit-mask` / `mask`) + `background-color: currentColor` with no border, padding, or background box (`height: 2rem; aspect-ratio: 385 / 130;`).
  2. **Center**: `<nav>` (`position-relative`) with `Home` (`/`), `Projects` (`/projects`), and `Contact` (`/contact`), plus a shared `.nav-indicator` element measured via `offsetLeft` / `offsetWidth` (`tick()`, `ResizeObserver`, `document.fonts.ready`) that smoothly slides (`translateX` + `width`) between active links in `--color-accent-primary`.
  3. **Right**: Two `<Selector>` instances inside `<div class="d-flex align-items-center gap-2 mx-auto">` (coordinated via `openMenu = $state<'theme' | 'locale' | null>(null)` so opening one closes the other) followed by an `Internals` button at the far right:
     - **Theme `<Selector>`**: Renders custom `trigger` and `option` snippets using `#snippet themeIcon(mode, size)` with explicit `width`/`height` SVG attributes (`17` on trigger, `15` in dropdown items), and invokes `theme.setMode(mode, origin)` for the circular View Transition wipe.
     - **Language `<Selector>`**: Uses default label rendering (`EN` / `BR` from `i18n.locales`).
  - Logo, nav links, and `Internals` scale subtly up on hover (`1.06`) and down on press (`0.95`), respecting `prefers-reduced-motion`.
- All visible text, `aria-label`, and `title` attributes come from `i18n.t.navbar`.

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
   - Import SVGs directly from `#lib/assets/...` instead of copying `<svg>` markup inline.
   - For monochrome SVGs using `stroke="currentColor"` (such as `logo.svg`), render with CSS `mask` + `background-color: currentColor` rather than `{@html ...}` (which triggers `svelte/no-at-html-tags`) or `<img>` (which ignores parent CSS `color`).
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
