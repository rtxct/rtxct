# Scroll Orb Route Fade Sync

## Summary / What Was Done
Synchronized `<Scroll />` visibility and scroll-position updates with SvelteKit's `onNavigate` route transitions (`140ms` fade-out, `180ms` fade-in) so the scroll orb fades out before the viewport scroll resets and fades back in at its new position after the route DOM swaps.

## Why
When navigating away from the bottom of a scrolled page, SvelteKit resets scroll position to the top on completion. Without fading the orb out and freezing metric updates during `onNavigate`, the orb could visibly jump from the bottom of the outgoing page to the top of the incoming page.

## Technologies Used
- SvelteKit `onNavigate` / `afterNavigate` (`$app/navigation`)
- CSS `opacity` transitions synchronized with `PAGE_FADE_OUT_MS` (`140ms`) and `PAGE_FADE_IN_MS` (`180ms`)

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/lib/components/body/scroll/scroll.svelte` | Modified | Added `isNavigating` gating via `onNavigate`, post-DOM `requestAnimationFrame` metric refresh, and `navigation.complete` fallback cleanup |
| `src/lib/components/body/scroll/__styles/scroll-orb.css` | Modified | Matched orb fade-out (`0.14s`) and fade-in (`0.18s`) opacity curves to the page transition timings |
| `modifications/scroll-orb-route-fade-sync.md` | Created | Recorded fix and verification results |

## Code Details
- `onNavigate` skips same-pathname navigations, cancels any pending post-navigation `requestAnimationFrame`, releases drag capture cleanly if held, sets `isNavigating = true`, and returns a post-DOM callback that refreshes metrics silently (`syncMetrics(true)`) before clearing `isNavigating = false`.
- `syncMetrics(force = false)` ignores intermediate scroll/resize events while `isNavigating && !force` so the fading-out orb remains stationary instead of jumping upward during fade-out.
- `navigation.complete` cleanup ensures `isNavigating` resets if a navigation is cancelled or aborted.

## Verification
Ran after final edits (`exit code 0`):
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.63s`).
- `yarn prettier --check src/lib/components/body/scroll`: `All matched files use Prettier code style!` (`Done in 0.34s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 5.21s`).
- `yarn build`: SSR (`✓ built in 470ms`, 285 modules) and client (`✓ built in 367ms`, 327 modules) production builds succeeded (`Done in 2.44s`).
