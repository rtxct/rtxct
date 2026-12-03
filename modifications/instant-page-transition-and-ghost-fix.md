# Instant Page Transitions & Eliminate Repeat-Navigation Ghost on Mobile

## Summary / What Was Done

- **Preloaded viewport link code (`src/app.html`)**: Added `data-sveltekit-preload-code="viewport"` to `<body>` so visible navbar and project card route chunks preload automatically before taps occur.
- **Started fade-out immediately in `beforeNavigate` (`src/routes/+layout.svelte`, `src/routes/__logic/page-transition.ts`)**:
  - Added `prepare(navigation, element)` wired to `beforeNavigate`, starting the `110ms` CSS opacity fade-out right when a tap occurs (in parallel with SvelteKit's `load_route()`), eliminating perceived click-to-fade lag on mobile and unvisited routes.
  - Added a `2000ms` safety timeout in case a `beforeNavigate` is aborted before `onNavigate` runs.
- **Prevented repeat-navigation old-page ghost (`src/routes/__logic/page-transition.ts`, `src/routes/__styles/page-transition.css`)**:
  - Removed dynamic `.page-transition-stage.is-transitioning { will-change: opacity; }` GPU tile promotion/demotion on tall mobile containers.
  - Set `element.style.visibility = 'hidden'` once fade-out completes and held it hidden through SvelteKit's DOM swap, scroll reset, and two `requestAnimationFrame` paint-settle frames before clearing `visibility` at `opacity: 0` and fading the new route in over `160ms`.

## Why

- Previously, `page-transition.ts` only began fading out inside `onNavigate` (which runs *after* `load_route()` finishes), creating noticeable tap delay on mobile and uncached routes, while `will-change: opacity` toggling and single-rAF reveal allowed mobile compositor tile caches to flash a ghost frame of cached previous views when navigating back into visited pages.

## Technologies Used

- SvelteKit 3 (`beforeNavigate`, `onNavigate`, `data-sveltekit-preload-code="viewport"`)
- CSS `opacity` + `visibility: hidden` transitions (`transitionend`, double `requestAnimationFrame`)
- TypeScript 6 (`strict: true`)

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/app.html` | Modified | Enable `data-sveltekit-preload-code="viewport"` |
| `src/routes/__styles/page-transition.css` | Modified | Remove `.is-transitioning` dynamic `will-change: opacity` layer toggling |
| `src/routes/__logic/page-transition.ts` | Modified | Add `beforeNavigate` fade-out start (`110ms`), `visibility: hidden`, and 2-rAF fade-in (`160ms`) |
| `src/routes/+layout.svelte` | Modified | Wire `beforeNavigate` to `pageTransition.prepare` |
| `AGENTS.md` | Modified | Document `beforeNavigate` + `onNavigate` flow and viewport code preloading |
| `modifications/instant-page-transition-and-ghost-fix.md` | Created | Modification log for this change |

## Code Details

- `startLeave(element, targetPathname)` initiates `PAGE_FADE_OUT_MS` (`110ms`) opacity transition immediately from `beforeNavigate` and sets `visibility: hidden` + `opacity: 0` upon completion, returning a claimable `PendingLeave` handle matched in `onNavigate`.
- `run(navigation, element)` awaits the claimed `leavePromise`, swaps routes while hidden, waits two `requestAnimationFrame` ticks for new layout/scroll/rasterization to settle, resets `transition: none; opacity: 0; visibility: ''`, and transitions to `opacity: 1` over `PAGE_FADE_IN_MS` (`160ms`).

## Verification

- `yarn prettier --write src/routes/+layout.svelte src/routes/__logic/page-transition.ts src/routes/__styles/page-transition.css` — passed (`unchanged`, `exit code 0`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check src/routes/+layout.svelte src/routes/__logic/page-transition.ts src/routes/__styles/page-transition.css` — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`289` server modules / `331` client modules transformed, `exit code 0`).
