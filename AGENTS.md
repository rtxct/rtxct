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
    │   │   ├── effect.svelte           # Global ambient particle canvas with mouse shrink-circle zone
    │   │   ├── body/
    │   │   │   └── item.svelte         # Reusable L-corner-bordered content frame (`children` snippet)
    │   │   ├── footer/
    │   │   │   └── footer.svelte       # Global centered copyright footer
    │   │   ├── header/
    │   │   │   ├── navbar.svelte       # Global header navigation bar
    │   │   │   └── selector.svelte     # Reusable circular button + vertical dropdown selector
    │   │   └── utils/
    │   │       ├── button.svelte       # Reusable theme-aware action/submit button (`variant`, `children`)
    │   │       └── filter.svelte       # Reusable rounded search filter input (`value` bindable)
    │   ├── locales/
    │   │   ├── en_US.locale.json       # English (US) translations
    │   │   └── pt_BR.locale.json       # Portuguese (BR) translations
    │   ├── themes/
    │   │   ├── dark.theme.json         # Dark theme palette
    │   │   └── light.theme.json        # Light theme palette
    │   ├── home-typing.svelte.ts       # Module-level per-slide live typewriter state & rAF ticker
    │   ├── i18n.svelte.ts              # Reactive i18n state (`i18n.lang`, `i18n.t`, `i18n.locales`, `i18n.init()`)
    │   └── theme.svelte.ts             # Reactive theme state (`theme.mode`, `theme.modes`, `theme.toggle()`, `theme.init()`)
    └── routes/
        ├── +layout.svelte              # Root layout: theme.init(), <Effect />, <Cursor />, <Navbar />, <Footer />, {@render children()}
        ├── +page.svelte                # Home route (`/`)
        ├── projects/
        │   ├── +page.svelte            # Projects route (`/projects`) importing project-1..9
        │   └── project-{1..9}.svelte   # Isolated project card components wrapping `<Item compact>`
        └── contact/
            ├── +page.svelte            # Contact route (`/contact`) importing socials and form
            ├── form.svelte             # Isolated contact form panel (Name, Contact, Message, Submit)
            └── socials.svelte          # Isolated socials panel wrapping `<Item compact>` + WhatsApp button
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
- `html body { background-color: transparent; }` overrides Bootstrap's `body` background so a live `div[data-theme-wave]` overlay (`position: fixed; inset: 0; z-index: -2; pointer-events: none;`) and `<Effect />` canvas (`z-index: -1`) can animate between `html`'s background and the foreground content (`color: var(--color-text-primary); transition: color 0.3s ease;`, disabled under `prefers-reduced-motion: reduce`).
- `src/routes/+layout.svelte` imports `bootstrap/dist/css/bootstrap.min.css` (CSS only; no Bootstrap JS so SSR stays safe and Svelte 5 `$state` controls interactivity), initializes both theme and i18n on mount (`theme.init()`, `i18n.init()`), sets the favicon, renders `<Effect />` and `<Cursor />` globally, and wraps `<Navbar />`, a flex-growing `.app-content` slot for `{@render children()}`, and `<Footer />` inside a full-height flex shell (`.app-shell { min-height: 100dvh; }`).

### 4.2 Theming (`src/lib/theme.svelte.ts` & `src/lib/themes/*.theme.json`)

- Uses Svelte 5 `$state<ThemeMode>('dark')` where `export type ThemeMode = keyof typeof themes` (`'dark' | 'light'`).
- `theme.init()` runs in the browser, reading `localStorage.getItem('theme')` or falling back to `window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'`.
- `theme.modes` exposes `Object.keys(themes) as ThemeMode[]` for building selector menus.
- Setting `theme.mode` (or calling `theme.toggle()`) cancels any active wave transition, calls `applyCssVars(themes[value].colors)`, and persists the selection to `localStorage`.
- `theme.setMode(value, origin?)` animates theme switches **asynchronously** without blocking DOM updates, live typing (`home-typing.svelte.ts`), or the custom cursor: it preserves the previous `--color-background-base` on `<html>`, immediately scopes target `--color-*` variables onto any `[data-theme-immediate]` elements (`applyCssVars(..., el)` at `0ms`) so controls near the wave origin update in sync with the wave without waiting for the global swap, appends an `aria-hidden` `div[data-theme-wave]` (`z-index: -2`) painted with the target `background.base`, animates `clipPath` via the Web Animations API (`Element.prototype.animate`) from `origin` to the farthest viewport corner (`900ms`, `cubic-bezier(0.4, 0, 0.2, 1)`), updates all non-base foreground/surface/accent CSS variables on `:root` after `200ms` (`skipBaseBackground = true`), and commits `--color-background-base`, clears inline overrides from `[data-theme-immediate]` (`clearCssVars`), and removes the wave element on `animation.finished` (handling rapid consecutive switches via `cancelActiveTransition()` and falling back cleanly to instant `theme.mode = value` when unsupported or under `prefers-reduced-motion: reduce`).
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
- Uses `:global(*) { cursor: none !important; }` to hide the native cursor across all elements while rendering `.cursor-canvas` at `z-index: 9999`.
- Uses **only theme CSS variables**:
  - Default gradient (`#bibata-ice-fill`): `--color-text-primary` to `color-mix(in srgb, var(--color-text-primary) 82%, var(--color-text-secondary))`.
  - Hover gradient (`#bibata-ice-hover`): `--color-text-primary` across `0%–45%`, transitioning at `100%` to `color-mix(in srgb, var(--color-text-primary) 40%, var(--color-accent-primary))` so only a subtle corner highlight picks up the accent color on interactive hover.
  - Stroke & drop shadow: `--color-background-base` (default), `--color-text-on-accent` (hover), and `color-mix(in srgb, var(--color-background-recessed) 45%, transparent)` for the shadow.

### 4.5 Navbar & Header Selector (`src/lib/components/header/navbar.svelte`, `selector.svelte`)

- `selector.svelte` is a generic reusable single-selector component (`generics="T extends string"`) consisting of one circular trigger button (`.selector-trigger`) and one vertical Bootstrap dropdown menu (`.dropdown-menu.selector-menu`) that automatically filters out the currently selected `value`:
  - Exports `SelectorOption<T>` (`{ value: T; label: string }`) and `SelectorOrigin` (`{ x: number; y: number }`), and accepts `options`, `value`, `onSelect(value, origin?)`, `ariaLabel`, optional `open` / `onToggle` (controlled or uncontrolled), optional `title`, and optional `trigger` / `option` snippets.
  - Captures the trigger button's center coordinates (`getBoundingClientRect()`) on selection and passes them as `origin` to `onSelect`, handles outside-click and `Escape` dismissal via `<svelte:window>`, renders `.selector-trigger` as a crisp `2.25rem × 2.25rem` circle (`border-radius: 50%`, `appearance: none`), overrides Bootstrap's `--bs-dropdown-*` CSS variables strictly with `--color-*` theme variables, and scales triggers (`1.08` hover / `0.94` active) and dropdown items (`1.04` hover / `0.96` active) with `prefers-reduced-motion` support.
- `navbar.svelte` supports sticky (`position: sticky; top: 0; z-index: 100;`) desktop/tablet (`>= 768px`, `.site-header`) and mobile (`< 768px`, `.mobile-header`) headers sharing the reactive route state, selectors, and `isScrolled` backdrop (`window.scrollY > 8` applies a translucent frosted `--color-background-base` bar):
  - **Desktop & Tablet (`.site-header`, hidden at `max-width: 767.98px`)**: Uses a 3-column CSS grid (`grid-template-columns: 1fr auto 1fr; align-items: center;`, tightened padding/gaps at `max-width: 991.98px` for tablet fit with `white-space: nowrap` on nav links and `Internals`) alongside Bootstrap layout utilities (`w-100`, `d-flex`, `d-inline-flex`, `align-items-center`, `gap-*`, `mx-auto`, `border-0`, `bg-transparent`, `text-decoration-none`). Custom grid/link classes use `.site-header` and `.site-nav-link` to avoid colliding with Bootstrap's `.navbar` / `.nav-link` classes:
    1. **Left**: Home link (`resolve('/')`) displaying `#lib/assets/logo.svg` via CSS alpha `mask` (`-webkit-mask` / `mask`) + `background-color: currentColor` with no border, padding, or background box (`height: 2rem; aspect-ratio: 385 / 130;`).
    2. **Center**: `<nav>` (`position-relative`) with `Home` (`/`), `Projects` (`/projects`), and `Contact` (`/contact`), plus a shared `.nav-indicator` element measured via `offsetLeft` / `offsetWidth` (`tick()`, `ResizeObserver`, `document.fonts.ready`) that smoothly slides (`translateX` + `width`) between active links in `--color-accent-primary`.
    3. **Right**: Two `<Selector>` instances inside `<div class="d-flex align-items-center gap-2 mx-auto" data-theme-immediate>` (coordinated via `openMenu = $state<MenuKey | null>(null)` so opening one closes the other, with `data-theme-immediate` ensuring both selector triggers and menus update colors immediately at `0ms` alongside the circular wave origin) followed by an `Internals` button at the far right:
       - **Theme `<Selector>`**: Renders custom `trigger` and `option` snippets using `#snippet themeIcon(mode, size)` with explicit `width`/`height` SVG attributes (`17` on trigger, `15` in dropdown items), and invokes `theme.setMode(mode, origin)` for the non-blocking circular background wave.
       - **Language `<Selector>`**: Uses default label rendering (`EN` / `BR` from `i18n.locales`).
  - **Mobile (`.mobile-header`, visible at `max-width: 767.98px`)**: Keeps the centered home logo always visible at the top, toggles a collapsible `transition:slide` drawer (`.mobile-drawer`) containing a 2-column centered link grid (`Home` & `Projects` on row 1, centered `Contact` on row 2) plus separate-keyed theme/locale `<Selector>` instances (`mobile-theme` / `mobile-locale` inside `data-theme-immediate`), and places the rotating double-chevron toggle button directly beneath the logo (when closed) or drawer (when open). (`Internals` moves to `<Footer />` on mobile.)
  - Logo, nav links, drawer button, and `Internals` include subtle hover/press scale feedback respecting `prefers-reduced-motion`.
- All visible text, `aria-label`, and `title` attributes come from `i18n.t.navbar`.

### 4.6 Reusable Body Item & Home Carousel (`src/lib/components/body/item.svelte`, `src/lib/home-typing.svelte.ts`, `src/routes/+page.svelte`)

- `src/lib/components/body/item.svelte` is a reusable layout container (`Props`: optional `children` `Snippet`, `class`, `contentClass`, and `compact` boolean) that draws L-shaped corner borders at the **top-left** (`::before`) and **bottom-right** (`::after`) in `--color-text-primary` around an inner `.body-item-content` `<div>` capable of wrapping arbitrary text, images, or composite layouts. When `compact` is enabled (such as in grid cards), `.body-item.compact` switches to full-height flex stretching (`height: 100%; padding: 0.9rem; --corner-offset: 8px;`) with scaled corner bars while keeping the same intro fade-in (`hasPlayedIntro`, `document.fonts.ready` + `220ms`, `1.1s`) and diagonal hover movement. Responsive paddings adjust cleanly at `<= 991.98px` and `<= 767.98px`.
- `src/lib/home-typing.svelte.ts` manages per-slide live typewriter state (`started`, `chars`, `done`, `nextTickAt`) keyed by `slide.id` at module scope so progress resets on full browser reload while surviving SPA navigation:
  - `homeTyping.startSlide(id)` starts a slide once (`prefers-reduced-motion: reduce` marks it immediately `done`); visiting another slide starts that slide while previously started slides continue advancing independently in a single shared `requestAnimationFrame` loop that stops automatically once all started slides finish.
  - `homeTyping.skipSlide(id)` immediately finishes only the specified slide.
  - `homeTyping.getDisplay(slide)` returns `{ title, body, inTitle, done }`, returning full localized text once `done` so language switches never truncate completed slides.
- `src/routes/+page.svelte` composes `<Item>` inside a responsive CSS Grid showcase (`.carousel-stage`) driven by `i18n.t.home` (`slides` array, `skip`, and `aria` strings):
  - **Layout-locked live typing**: Stacks an invisible `.slide-ghost` holding the full slide text behind `.slide-live` in a CSS Grid cell (`grid-area: 1 / 1`) to prevent height jumps while typing, paired with a blinking `--color-accent-primary` `.typing-caret`.
  - **Per-slide Skip button**: Renders `.skip-btn` inside `<Item>` (`.slide-footer`) only while `!typed.done`, removing itself automatically when clicked or when typing finishes naturally.
  - **Responsive grid & arrows/dots**: Desktop/tablet (`>= 768px`) place left/right `.arrow-btn` flanking `.home-item-wrap` (`minmax(0, 44rem)`) with `.dots` centered below (`row-gap: 2.5rem` desktop, `2rem` tablet); mobile (`< 768px`) compresses `<Item>` vertically (`max-width: 24rem`, portrait `.slide-stack` height, `overflow-x: clip` on `.home-page`) and aligns `'prev dots next'` cleanly on the bottom row. Also supports `ArrowLeft` / `ArrowRight` keyboard shortcuts when not typing in an input.
  - **Slide transition**: Uses `{#key activeIndex}` with an in-only `fly` transition (`x: direction * 24`, `240ms`, `0ms` under `prefers-reduced-motion: reduce`) to avoid double-height layout jumps.
  - **Bottom pagination dots** (`.dots`, `role="tablist"`) render 4 circular buttons keyed by `slide.id`, highlighting the active dot in `--color-accent-primary`.
  - `.skip-btn`, `.arrow-btn`, and `.dot` all include subtle hover scale-up and `:active` scale-down feedback respecting `prefers-reduced-motion`.

### 4.7 Global Particle Background Effect (`src/lib/components/effect.svelte`)

- Rendered globally in `src/routes/+layout.svelte` (`<Effect />`) on an `aria-hidden`, `pointer-events: none` HiDPI `<canvas class="effect-canvas">` at `z-index: -1` (layered above `div[data-theme-wave]` at `z-index: -2` and behind foreground page content and `<Cursor />`).
- Disabled automatically when `(prefers-reduced-motion: reduce)` matches (skips initialization and hides `.effect-canvas`).
- Renders circular dots arranged in a viewport-centered grid (`GRID_SPACING = 76px`, rebuilt on `resize`, capped `devicePixelRatio` at `2`, clamped `dt <= 0.05s`), where each dot moves gently within a small `4px`–`10px` radius around its grid point using independent per-dot sinusoidal frequencies and phases.
- Smoothly follows the pointer (`mousemove` / `mouseleave` / `blur`) with a large responsive circle (`circleRadius` clamped between `110px` and `170px`) using an asymmetric outer halo that scales dots up to `~1.78x` right outside the shrink border and tapers smoothly back to normal size farther away, while softly shrinking dot radius down to `0.32x` and alpha down to `0.35x` near the pointer center.
- Uses **only theme CSS variables** by observing `document.documentElement`'s `style` attribute via `MutationObserver` and reading `--color-text-secondary`, `--color-accent-emphasis`, and `--color-accent-primary` via `getComputedStyle`.

### 4.8 Global Footer (`src/lib/components/footer/footer.svelte`)

- Rendered globally at the bottom of `.app-shell` in `src/routes/+layout.svelte`.
- On mobile (`< 768px`), displays `.footer-internals` (`i18n.t.navbar.internals`) centered directly above the copyright text (hidden at `>= 768px` where `Internals` stays in `.site-header`).
- Centers `<p class="footer-copy">` inside `<footer class="site-footer">` displaying the localized copyright statement (`© {year} {i18n.t.footer.owner}. {i18n.t.footer.rights}`) for `"rtxct"` sourced from `en_US.locale.json` and `pt_BR.locale.json`.
- Uses `--color-text-secondary` with a `color 0.3s ease` theme transition (disabled under `prefers-reduced-motion: reduce`) and zero hardcoded strings or colors.

### 4.9 Reusable Filter & Projects Route (`src/lib/components/utils/filter.svelte`, `src/routes/projects/+page.svelte`, `src/routes/projects/project-*.svelte`)

- `src/lib/components/utils/filter.svelte` is a reusable search/filter input bar (`value = $bindable('')`, `placeholder`, `ariaLabel`, optional `clearAriaLabel`, optional `class`) featuring a magnifying-glass SVG icon, clean borderless `<input type="search">` inside a `--color-background-surface` / `--color-border-subtle` container (highlighting `--color-accent-primary` on `:focus-within`), and a clear button shown while `value.length > 0`.
- `src/routes/projects/project-1.svelte` through `project-9.svelte` are 9 isolated mock project components wrapping `<Item compact>` around rounded surface cards (`.project-card`) with varied visual previews (SVG graphs/diagrams, theme token swatches, diff bars, and editorial text layouts) strictly driven by `--color-*` variables and `i18n.t.projects.items.projectN`.
- `src/routes/projects/+page.svelte` mounts `<Filter bind:value={query} ... />` centered above a responsive grid (`3` columns desktop, `2` columns tablet `<= 991.98px`, `1` column mobile `<= 767.98px`), filters projects accent-insensitively across localized `title`, `category`, `description`, and `tags` (`<entry.component />`), and displays a localized empty state with a reset button when no cards match.

### 4.10 Reusable Button & Contact Route (`src/lib/components/utils/button.svelte`, `src/routes/contact/+page.svelte`, `socials.svelte`, `form.svelte`)

- `src/lib/components/utils/button.svelte` is a reusable button component (`children`, `type`, `variant: 'default' | 'primary'`, `disabled`, `ariaLabel`, `class`, `onclick`) styled with `--color-background-surface` / `--color-border-subtle` (`default`) or `--color-accent-primary` / `--color-text-on-accent` (`primary`, hovering to `--color-accent-hover`), scale feedback, and `prefers-reduced-motion` support.
- `src/routes/contact/socials.svelte` isolates the left panel: wraps `<Item compact>` around a rounded surface card (`.socials-card`) displaying centered `Socials` mock handles (LinkedIn, GitHub) at top and `Direct Contact` with a `<Button type="button">{social.whatsapp}</Button>` anchored at the bottom via `mt-auto` (UI-only mock button without redirect logic).
- `src/routes/contact/form.svelte` isolates the right panel: renders controlled `$state` fields (`Name`, `Contact`, `Message` textarea) with right-aligned labels (`left`-aligned on mobile `< 768px`) and a centered `<Button type="submit" variant="primary">{labels.submit}</Button>`, preventing default submission cleanly as a UI-only mock form.
- `src/routes/contact/+page.svelte` arranges `<Socials />` and `<Form />` inside a centered responsive CSS Grid (2 columns desktop `>= 992px`, tightened 2 columns tablet `<= 991.98px`, single stacked column mobile `<= 767.98px`), sourced strictly from `i18n.t.contact` and `--color-*` theme variables.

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
