# Asynchronous Non-Blocking Theme Transition

## Summary / What Was Done

Replaced the synchronous `document.startViewTransition` theme-switching implementation with an asynchronous, non-blocking Web Animations API (`Element.prototype.animate`) circular background wave overlay (`div[data-theme-wave]`) layered behind transparent `body` content at `z-index: -1`. This allows the home page's live letter-by-letter typewriter (`home-typing.svelte.ts`), blinking caret, and custom animated SVG cursor (`cursor.svelte`) to continue updating live throughout the 900ms theme wipe without freezing.

## Why

`document.startViewTransition` captures static root snapshots (`::view-transition-old(root)` and `::view-transition-new(root)`) and composites them over the live DOM for the entire 900ms animation, making active JavaScript/CSS animations such as the live home typewriter and custom cursor appear frozen while the theme changes. Painting only the expanding circular background into an `aria-hidden` `div[data-theme-wave]` behind a transparent `body` keeps all live DOM elements active on screen while producing the same radial transition from the selector button origin.

## Technologies Used

- **Web Animations API (`Element.prototype.animate`)** — animates `clip-path: circle(...)` asynchronously off the compositor without DOM snapshot blocking.
- **Svelte 5 Runes (`$state`)** — preserves immediate reactive `theme.mode` updates alongside `localStorage` persistence.
- **CSS Custom Properties & Specificity** — `html` holds the outgoing `--color-background-base` while `html body` overrides Bootstrap's `body` background to `transparent`, paired with `transition: color 0.3s ease` and `@media (prefers-reduced-motion: reduce)` guards.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/app.html` | Modified | Moved base background onto `html`, made `html body` transparent, added `div[data-theme-wave]` positioning and `color` transition (+ reduced-motion guard), removed `::view-transition-*` / `@keyframes theme-circle-reveal` / `html[data-theme-transitioning]` |
| `src/lib/theme.svelte.ts` | Modified | Removed `tick` / `document.startViewTransition`; added `cancelActiveTransition()`, `skipBaseBackground` in `applyCssVars()`, and non-blocking `waveEl.animate(...)` with 200ms foreground swap and completion cleanup |
| `src/lib/components/cursor.svelte` | Modified | Removed obsolete `view-transition-name: custom-cursor;` from `.cursor-canvas` |
| `src/routes/+page.svelte` | Modified | Added `transition: color 0.3s ease;` on `.slide-title` and `.slide-text` and cleared transitions under `@media (prefers-reduced-motion: reduce)` |
| `AGENTS.md` | Modified | Updated Sections 4.1, 4.2, and 4.4 to describe the asynchronous wave architecture |
| `modifications/async-non-blocking-theme-transition.md` | Created | Recorded this modification |

## Code Details

- **Layering (`src/app.html`)**:
  - `html` retains `background-color: var(--color-background-base)` (`min-height: 100dvh`).
  - `html body` sets `background-color: transparent;` (higher specificity than Bootstrap's `body` rule so the wave beneath `body` remains visible).
  - `div[data-theme-wave]` uses `position: fixed; inset: 0; z-index: -1; pointer-events: none;`.
- **Two-phase variable update (`src/lib/theme.svelte.ts`)**:
  1. On `theme.setMode(value, origin?)`, `--color-background-base` on `document.documentElement` stays pinned to the previous background while `mode` updates immediately and `waveEl` animates `circle(0px at x y)` -> `circle(endRadius at x y)` over `900ms` (`cubic-bezier(0.4, 0, 0.2, 1)`).
  2. At `200ms`, `applyCssVars(themes[value].colors, '--color', true)` updates all text, border, surface, and accent custom properties (`skipBaseBackground = true`) so typography fades smoothly (`transition: color 0.3s ease`) as the wave passes behind it.
  3. On `animation.finished` (if still the active transition), `applyCssVars(themes[value].colors)` commits `--color-background-base` and removes `waveEl`.
  4. Rapid consecutive calls invoke `cancelActiveTransition()` to clear timers, cancel in-flight animations, and remove stale wave elements cleanly.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; command execution failed in this environment due to a sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`), so automated `svelte-check`, `prettier`, and `eslint` runs could not complete here.
- Manually inspected all modified files (`src/app.html`, `src/lib/theme.svelte.ts`, `src/lib/components/cursor.svelte`, `src/routes/+page.svelte`, `AGENTS.md`) for Prettier formatting conventions (`useTabs: true`, `singleQuote: true`, no trailing commas), strict TypeScript types, and `@typescript-eslint/no-floating-promises` safety (`void animation.finished.catch(...).finally(...)`).
