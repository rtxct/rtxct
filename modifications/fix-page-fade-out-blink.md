# Fix Old-Page Blink After Fade-Out in Page Transitions

## Summary / What Was Done

- Replaced Web Animations API (`element.animate`) fade-out / fade-in and `.cancel()` handoffs in `src/routes/__logic/page-transition.ts` with direct CSS `opacity` transitions (`element.style.transition` + `element.style.opacity`) plus `transitionend` (filtered by `event.target === element && event.propertyName === 'opacity'`) and a timeout safety fallback.
- Kept `element.style.opacity = '0'` continuously across the fade-out completion, SvelteKit DOM swap, and a 1-frame `requestAnimationFrame` settle before transitioning `opacity` to `'1'`, eliminating any compositor handoff window where the old page could flash back at `opacity: 1`.
- Updated `AGENTS.md` Section 4.1 to reflect CSS opacity transitions in `page-transition.ts`.

## Why

Calling `fadeOut.cancel()` after WAAPI `fill: 'forwards'` while updating inline `element.style.opacity = '0'` in the same tick could cause mobile WebKit/Blink compositors to momentarily drop the WAAPI layer before committing the inline `opacity: 0` style, blinking the old page right after fade-out. Using a single CSS opacity transition removes the WAAPI layer handoff completely.

## Technologies Used

- SvelteKit 3 (`onNavigate`, `navigation.complete`)
- CSS `opacity` transitions (`transitionend`, `requestAnimationFrame`)
- TypeScript 6 (`strict: true`)

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/routes/__logic/page-transition.ts` | Modified | Replace WAAPI animations with single-source CSS `opacity` transitions |
| `AGENTS.md` | Modified | Document CSS opacity page transition in Section 4.1 |
| `modifications/fix-page-fade-out-blink.md` | Created | Modification log for this change |

## Code Details

- `waitForOpacityTransition(element, durationMs)` resolves strictly on `event.target === element && event.propertyName === 'opacity'` or after `durationMs + 40ms`, and cleans up cleanly on interruption or `reset()`.
- During fade-out, starting opacity is committed (`element.style.transition = 'none'; element.style.opacity = String(startOpacity); void element.offsetHeight;`), transitioned to `'0'`, held at `'0'` through the post-navigation `requestAnimationFrame`, and transitioned smoothly to `'1'` before clearing inline transition/opacity styles.

## Verification

- `yarn prettier --write src/routes/__logic/page-transition.ts` — passed (`unchanged`, `exit code 0`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check src/routes/__logic/page-transition.ts` — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`289` server modules / `331` client modules transformed, `exit code 0`).
