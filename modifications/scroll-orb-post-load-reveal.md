# Reveal Custom Scroll Orb After Page Load and Speed Up Fade-In

## Summary / What Was Done

- **Delayed initial orb reveal until page is fully loaded (`scroll.svelte`)**:
  - Added `isPageReady = $state(false)` gated behind `Promise.all([waitForWindowLoad, waitForFonts])` + `requestAnimationFrame` in `onMount`, keeping the orb hidden during initial font/page loading.
- **Hidden orb immediately on leave and revealed after route load & fade-in (`scroll.svelte`)**:
  - Wired `beforeNavigate` alongside `onNavigate` to hide the orb immediately (`hideForNavigation()`) when leaving a scrolled page, freezing its position (`syncMetrics` ignores intermediate scroll/resize events while `isNavigating` is true) so it never slides upward as navigation starts.
  - Added `scheduleReveal(token, POST_NAV_REVEAL_DELAY_MS)` (`280ms`) after navigation settles so `syncMetrics(true, true)` snaps `displayOrbTop` silently while `visibility: hidden` and `opacity: 0`, then fades the orb in at its new resting position once the destination page has loaded and faded in.
- **Sped up orb fade-in and added `visibility` gating (`scroll-orb.css`)**:
  - Updated `.scroll-orb.is-visible` opacity transition from `3.2s` to `0.55s` (`0.1s` fade-out) and paired it with CSS `visibility` gating (`hidden` delayed `0.1s` on hide, `visible` immediately on show) to eliminate any ghost frames during repositioning.

## Why

Previously, navigating away while scrolled down allowed SvelteKit's scroll reset or concurrent page transition to move the orb upward while visible, and the `3.2s` fade-in made the orb appear far slower than page load. Waiting for full load/transition completion with `visibility: hidden` repositioning and `0.55s` fade-in keeps transitions clean and responsive.

## Technologies Used

- Svelte 5 (`$state`, `$derived`, `onMount`), SvelteKit 3 (`beforeNavigate`, `onNavigate`, `afterNavigate`)
- CSS transitions (`opacity`, `visibility`), `document.fonts.ready`, `requestAnimationFrame`
- TypeScript 6 (`strict: true`)

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/lib/components/body/scroll/__styles/scroll-orb.css` | Modified | Speed up fade-in (`0.55s`), add `0.1s` fade-out and `visibility` transition gating |
| `src/lib/components/body/scroll/scroll.svelte` | Modified | Gate initial display on full load and hide/reposition/reveal across `beforeNavigate` + `onNavigate` |
| `modifications/scroll-orb-post-load-reveal.md` | Created | Modification log for this change |

## Code Details

- `isVisible = $derived(isPageReady && metrics.scrollable && !isNavigating)` ensures `.scroll-orb.is-visible` is active only when the page is loaded, settled, and idle.
- `beforeNavigate` calls `hideForNavigation()` with a `2000ms` safety fallback (`BEFORE_NAV_SAFETY_TIMEOUT_MS`); `onNavigate`'s completion callback waits `POST_NAV_REVEAL_DELAY_MS` (`280ms`), snaps metrics inside `postNavFrame` while hidden, and clears `isNavigating` on `revealFrame`.

## Verification

- `yarn prettier --write src/lib/components/body/scroll/scroll.svelte src/lib/components/body/scroll/__styles/scroll-orb.css` — passed (`unchanged`, `exit code 0`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check src/lib/components/body/scroll/scroll.svelte src/lib/components/body/scroll/__styles/scroll-orb.css` — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`289` server modules / `331` client modules transformed, `exit code 0`).
