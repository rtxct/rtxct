# Slide Shell Theme Wave Background

## Summary / What Was Done
Added `background-color: var(--color-background-base)` to `.slide-shell` in `src/routes/styles/home-slide.css` and introduced a synchronized `[data-theme-wave-surface]` / `div[data-theme-wave-fill]` mechanism so the circular theme-selection wave expands across `.slide-shell` cleanly in lockstep with the viewport background wave.

## Why
Because `.slide-shell` paints above the global `div[data-theme-wave]` (`z-index: -2`) while `--color-background-base` stays pinned to the previous theme until the `900ms` wave completes, an opaque `.slide-shell` background would otherwise remain stuck in the old theme color for `900ms` and snap abruptly at the end. Projecting a synchronized local circular fill at `z-index: -1` inside `.slide-shell`'s isolated stacking context reveals the new base background cleanly beneath the slide stack and footer while keeping the `<Effect />` canvas dots hidden behind the card body.

## Technologies Used
- CSS Stacking Contexts (`isolation: isolate`, `z-index: -1`, `clip-path`)
- Web Animations API (`Element.prototype.animate`) synchronized from `theme.setMode()`
- Svelte 5 & TypeScript (`src/lib/theme.svelte.ts`)

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/routes/styles/home-slide.css` | Modified | Added `background-color: var(--color-background-base)` to `.slide-shell` |
| `src/routes/+page.svelte` | Modified | Added `data-theme-wave-surface` attribute to `.slide-shell` |
| `src/app.html` | Modified | Added global `[data-theme-wave-surface]` and `div[data-theme-wave-fill]` rules |
| `src/lib/theme.svelte.ts` | Modified | Extracted `mountWaveOverlay()` / `clearWaveOverlays()` and projected local surface waves during `theme.setMode()` |
| `AGENTS.md` | Modified | Documented `[data-theme-wave-surface]` and `.slide-shell` background sync in Sections 4.1, 4.2, and 4.6 |
| `modifications/slide-layer-theme-wave-background.md` | Created | Recorded implementation details and verification output |

## Code Details
- `src/app.html`: `[data-theme-wave-surface]` sets `position: relative; isolation: isolate;` and `div[data-theme-wave-fill]` sets `position: absolute; inset: 0; z-index: -1; border-radius: inherit; pointer-events: none;`.
- `src/lib/theme.svelte.ts`: `setMode(value, origin?)` shares `mountWaveOverlay()` across `document.body` (`data-theme-wave`) and every `[data-theme-wave-surface]` element (`data-theme-wave-fill`), translating the wave `origin` into each element's local coordinates (`x - rect.left`, `y - rect.top`) with identical `900ms` duration, `cubic-bezier(0.4, 0, 0.2, 1)` easing, and `endRadius`, and cleaning them up in `cancelActiveTransition()` and `animation.finished`.

## Verification
Ran after final edits (exit code `0`):
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.02s`).
- `yarn prettier --check src/lib/theme.svelte.ts src/routes/+page.svelte src/routes/styles/home-slide.css`: `All matched files use Prettier code style!` (`Done in 0.35s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 4.37s`).
- `yarn build`: SSR (`✓ built in 494ms`, 270 modules) and client (`✓ built in 308ms`, 311 modules) production builds succeeded (`Done in 2.35s`).
