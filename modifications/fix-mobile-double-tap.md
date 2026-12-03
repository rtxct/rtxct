# Fix Mobile Double-Tap Bug Across Navbar and Interactive Controls

## Summary / What Was Done

- **Enabled fast single-tap handling globally**:
  - Added `touch-action: manipulation` on interactive elements (`button`, `a`, `[role="button"]`, `input`, `select`, `textarea`) in `src/app.html`.
  - Scoped custom cursor hiding in `src/lib/components/cursor/__styles/cursor-hiding.css` strictly to `@media (pointer: fine) and (prefers-reduced-motion: no-preference)` so touch browsers preserve native `cursor: pointer` click semantics.
- **Fixed mobile navbar drawer tap timing & hit targets**:
  - Updated `src/lib/components/header/navbar/navbar.svelte` to close the mobile drawer on SvelteKit `onNavigate` and via `scheduleCloseMobileMenu` (`queueMicrotask(closeMobileMenu)`), keeping tapped links intact during the synchronous `click` bubble while still closing on same-route taps.
  - Enlarged `.mobile-drawer-toggle` to `min-width: 4.5rem; height: 2.5rem; padding: 0.5rem 1.75rem;` in `mobile-drawer.css` (and updated `.mobile-header` closed height to `6.25rem` in `header-shell.css`), and added `padding: 0.5rem 0.75rem;` on `.mobile-nav-link` in `mobile-nav-links.css`.
- **Gated all `:hover` styles behind `@media (hover: hover) and (pointer: fine)`**:
  - Wrapped `:hover` rules across all 20 component and route stylesheets so mobile touch browsers never enter a sticky `:hover` state or consume the first tap on hover styling while keeping `.active`, `.is-open`, and `:focus-visible` states active everywhere.

## Why

Mobile touch browsers (particularly iOS WebKit) can treat the first tap on an element with `:hover` rules or missing `cursor: pointer` / `touch-action: manipulation` as hover activation instead of dispatching `click`, and synchronously unmounting `#mobile-nav-drawer` on click could interfere with anchor navigation handling.

## Technologies Used

- CSS Interaction Media Features (`@media (hover: hover) and (pointer: fine)`)
- CSS `touch-action: manipulation`
- SvelteKit 3 (`onNavigate`), `queueMicrotask`

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/app.html` | Modified | Add `touch-action: manipulation` to interactive controls |
| `src/lib/components/cursor/__styles/cursor-hiding.css` | Modified | Scope `cursor: none !important` to fine pointers without clobbering touch cursors |
| `src/lib/components/header/navbar/navbar.svelte` | Modified | Defer mobile drawer close past click bubble and sync with `onNavigate` |
| `src/lib/components/header/navbar/__styles/mobile-drawer.css` | Modified | Enlarge mobile drawer toggle target and gate `:hover` |
| `src/lib/components/header/navbar/__styles/header-shell.css` | Modified | Update mobile header closed height (`6.25rem`) for larger toggle |
| `src/lib/components/header/nav-links/__styles/mobile-nav-links.css` | Modified | Enlarge `.mobile-nav-link` tap padding |
| `src/lib/components/utils/selector/__styles/selector-trigger.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/utils/selector/__styles/selector-menu.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/utils/filter/__styles/filter-clear.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/utils/button/__styles/button-base.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/utils/button/__styles/button-variants.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/body/item/__styles/item-animations.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/body/project/__styles/project-card.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/body/scroll/__styles/scroll-orb.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/header/navbar/__styles/internals-button.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/header/logo/__styles/logo-brand.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/header/nav-links/__styles/nav-links.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/lib/components/footer/__styles/footer-internals.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/routes/projects/option/__components/project-detail/__styles/project-detail-layout.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/routes/projects/__styles/projects-empty.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/routes/projects/__styles/projects-layout.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/routes/__styles/home-arrows.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/routes/__styles/home-slide.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/routes/__styles/home-dots.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `src/routes/contact/__components/socials/__styles/socials-card.css` | Modified | Gate `:hover` behind `(hover: hover) and (pointer: fine)` |
| `modifications/fix-mobile-double-tap.md` | Created | Modification log for this change |

## Code Details

- **Hover gating pattern**: Every `:hover` rule now lives inside `@media (hover: hover) and (pointer: fine) { ... }`, while `.active`, `.is-open`, and `:focus-visible` selectors remain un-gated, and `@media (max-width: 767.98px)` + `@media (prefers-reduced-motion: reduce)` follow afterwards to preserve transform overrides.
- **Navbar link click integrity (`navbar.svelte`)**: Tapping mobile `<Logo>` or `<NavLinks>` schedules drawer closure via `queueMicrotask` in addition to closing in `onNavigate`, ensuring the clicked `<a>` element stays in the DOM through SvelteKit's delegated click handler.

## Verification

- `yarn prettier --write` (on all 24 modified `.svelte` and `.css` files) — passed (`unchanged`, `exit code 0`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check` (on all 24 modified `.svelte` and `.css` files) — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`289` server modules / `331` client modules transformed, `exit code 0`).
