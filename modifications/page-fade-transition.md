# Page Fade Transition

## Summary / What Was Done
Added a crisp sequential fade-out / fade-in transition (`140ms` out, `180ms` in) for client-side route navigation in the root layout (`src/routes/+layout.svelte`), leaving `<Effect />`, `<Cursor />`, `<Navbar />`, and `<Footer />` persistent across route changes.

## Why
Provide smooth visual continuity when switching pages via the navbar without delaying navigation or causing vertical layout jumps (such as footer shifting or centered-page compression) between routes of different heights.

## Technologies Used
- SvelteKit `onNavigate` (`$app/navigation`) lifecycle hook
- Web Animations API (`Element.prototype.animate`)
- TypeScript strict mode & CSS custom class states (`prefers-reduced-motion: reduce` aware)

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/routes/logic/page-transition.ts` | Created | `createPageTransitionController()` managing fade-out/fade-in animations, interruption safety, and reduced-motion bypass |
| `src/routes/styles/page-transition.css` | Created | `.page-transition-stage.is-transitioning` and `.is-leaving` helper styles |
| `src/routes/+layout.svelte` | Modified | Wired `onNavigate` controller and `.page-transition-stage` binding on `.app-content` |
| `AGENTS.md` | Modified | Updated Section 3 directory tree and Section 4.1 global shell docs |
| `modifications/page-fade-transition.md` | Created | Recorded modification details and verification output |

## Code Details
- `src/routes/logic/page-transition.ts` exports `PAGE_FADE_OUT_MS = 140`, `PAGE_FADE_IN_MS = 180`, and `createPageTransitionController()`.
- On navigation to a different `url.pathname`, `run()` reads the current computed opacity before cancelling any in-flight animation, fades `.app-content` out to `opacity: 0` with `pointer-events: none` (`.is-leaving`), awaits animation completion before SvelteKit swaps route DOM, clears `is-leaving`, and returns a post-DOM callback that fades `.app-content` in from `0` to `1`.
- Rapid consecutive navigations and cancellations are tracked via an incrementing `activeToken` and `navigation.complete` fallback cleanup.
- Under `prefers-reduced-motion: reduce` (or when `Element.prototype.animate` is unavailable), transitions are skipped cleanly.

## Verification
Ran after final edits (exit code `0`):
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.19s`).
- `yarn prettier --check src/routes`: `All matched files use Prettier code style!` (`Done in 0.60s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 4.67s`).
- `yarn build`: SSR (`✓ built in 557ms`, 256 modules) and client (`✓ built in 360ms`, 297 modules) production build succeeded (`Done in 2.57s`).
