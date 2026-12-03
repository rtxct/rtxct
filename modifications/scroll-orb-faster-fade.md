# Faster Scroll Orb Fade and Anti-Flicker Sequence

## Summary / What Was Done
Sped up `<Scroll />` fade-out/fade-in CSS opacity transitions (`75ms` out / `120ms` in) and separated post-navigation orb repositioning from reveal across two sequential `requestAnimationFrame` frames inside `src/lib/components/body/scroll/scroll.svelte`.

## Why
A `140ms` orb fade-out finished at the exact same instant as the page DOM swap, letting a browser paint frame catch the orb mid-transition during SvelteKit's scroll reset. Fading out in `75ms` synchronously at `onNavigate` start (completing ahead of the `140ms` page fade-out) and applying `syncMetrics(true)` one animation frame before re-enabling `.is-visible` prevents any flicker or teleportation.

## Technologies Used
- SvelteKit `onNavigate` (`$app/navigation`)
- Nested `requestAnimationFrame` commit-then-reveal scheduling
- Fast CSS `opacity` transitions (`0.075s` out, `0.12s` in)

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/lib/components/body/scroll/__styles/scroll-orb.css` | Modified | Tightened fade-out to `0.075s` and fade-in to `0.12s` |
| `src/lib/components/body/scroll/scroll.svelte` | Modified | Removed `.is-visible` immediately on navigation start and separated `syncMetrics(true)` from `isNavigating = false` across two rAF frames via `cancelNavFrames()` |
| `modifications/scroll-orb-faster-fade.md` | Created | Recorded timing and anti-flicker details |

## Code Details
- `orbEl?.classList.remove('is-visible')` triggers the `75ms` fade-out on the exact navigation tick without waiting for a Svelte reactive flush.
- Post-DOM frame 1 (`postNavFrame`) applies `syncMetrics(true)` while the orb is still invisible (`opacity: 0`); frame 2 (`revealFrame`) sets `isNavigating = false` to fade `.is-visible` cleanly in at the top of the new route.

## Verification
Ran after final edits (`exit code 0`):
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.02s`).
- `yarn prettier --check src/lib/components/body/scroll`: `All matched files use Prettier code style!` (`Done in 0.38s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 4.35s`).
- `yarn build`: SSR (`✓ built in 399ms`, 285 modules) and client (`✓ built in 273ms`, 327 modules) production builds succeeded (`Done in 2.24s`).
