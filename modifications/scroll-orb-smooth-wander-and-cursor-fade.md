# Scroll Orb Smooth Wander and Cursor Fade

## Summary / What Was Done
Fixed the choppy, sluggish wander motion on `<Scroll />` by replacing slow discrete random-target retargeting with continuous dual-harmonic Lissajous motion (`ORB_WANDER_RADIUS = 3.4`) and applying `transform` directly inside the `requestAnimationFrame` callback without Svelte reactivity overhead. Additionally, configured the custom SVG cursor (`.cursor-canvas`) to fade smoothly out (`opacity: 0`, `0.18s`) while holding/dragging the scroll orb and fade back in upon release, backed by pointer-event tracking so `setPointerCapture` never desyncs cursor coordinates or click state.

## Why
Discrete target switching inside a tiny radius crept only a few pixels per second and appeared to run at a low frame rate, while dragging with pointer capture on the orb could conflict visually and behaviorally with mouse-only listeners on `<Cursor />`.

## Technologies Used
- Continuous dual-harmonic trigonometric motion + exponential drag amplitude easing (`requestAnimationFrame`)
- Direct DOM `element.style.transform` updates (`translate3d`)
- CSS `opacity` transitions driven by `html.is-orb-scrolling`
- Pointer Events (`pointermove`, `pointerdown`, `pointerup`, `pointercancel`, `pointerover`)

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/lib/components/body/scroll/__logic/scroll-wander.ts` | Modified | Replaced discrete targets with smooth dual-harmonic Lissajous wander (`ORB_WANDER_RADIUS = 3.4`) and amplitude damping |
| `src/lib/components/body/scroll/scroll.svelte` | Modified | Switched wander coordinates to direct DOM `transform` updates via `applyOrbTransform()` and removed redundant `preventDefault()` |
| `src/lib/components/cursor/__styles/cursor-canvas.css` | Modified | Added `0.18s ease` opacity transition and `html.is-orb-scrolling .cursor-canvas { opacity: 0; }` |
| `src/lib/components/cursor/__logic/cursor-engine.ts` | Modified | Switched global cursor tracking from `mouse*` to `pointer*` events (`pointercancel` included) |
| `modifications/scroll-orb-smooth-wander-and-cursor-fade.md` | Created | Recorded fixes and verification results |

## Code Details
- `scroll-wander.ts` drives non-repeating X/Y offsets at `1.35 / 2.17` and `1.63 / 2.51` rad/s with random phase offsets, strictly radial-clamped inside `3.4px` (tighter than `grid.ts`'s `4px–10px`), easing amplitude to `0` on drag.
- Removing reactive `$state` updates on `wanderX`/`wanderY` eliminates Svelte template diffs on every animation frame while dragging or wandering.
- `cursor-engine.ts` uses `pointermove`/`pointerdown`/`pointerup`/`pointercancel`/`pointerover` so the cursor continues updating coordinates smoothly even while `<Scroll />` holds pointer capture and fades out/in cleanly.

## Verification
Ran after final edits (`exit code 0`):
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.55s`).
- `yarn prettier --check src/lib/components/body/scroll src/lib/components/cursor`: `All matched files use Prettier code style!` (`Done in 0.37s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 5.38s`).
- `yarn build`: SSR (`✓ built in 523ms`, 285 modules) and client (`✓ built in 298ms`, 327 modules) production builds succeeded (`Done in 2.47s`).
