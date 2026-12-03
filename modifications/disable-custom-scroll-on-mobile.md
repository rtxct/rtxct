# Disable Custom Orb Scroll on Mobile Viewports

## Summary / What Was Done

- Scoped native scrollbar hiding in `src/lib/components/body/scroll/__styles/scroll-hiding.css` to `@media (min-width: 768px)` so mobile viewports retain normal browser scrolling.
- Updated `src/lib/components/body/scroll/__styles/scroll-orb.css` under `@media (max-width: 767.98px)` to set `.scroll-orb { display: none; }`.
- Added `MOBILE_SCROLL_MEDIA_QUERY` (`'(max-width: 767.98px)'`) and `isMobileScrollViewport()` in `src/lib/components/body/scroll/__logic/scroll-metrics.ts`, returning `INITIAL_SCROLL_METRICS` on mobile viewports.
- Updated `src/lib/components/body/scroll/scroll.svelte` to listen for media query changes across the mobile breakpoint and release any active drag/pointer capture state if `metrics.scrollable` becomes `false`.
- Updated `AGENTS.md` Section 4.6 to document desktop-only activation of the custom orb scroll.

## Why

On touch/mobile viewports (`<= 767.98px`), native browser scrolling and touch gestures provide the expected UX without an overlaid floating scroll orb.

## Technologies Used

- Svelte 5 (`$state`, `$derived`, `onMount`)
- CSS Media Queries (`min-width: 768px` and `max-width: 767.98px`)
- TypeScript 6 (`strict: true`, `window.matchMedia`)

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/lib/components/body/scroll/__styles/scroll-hiding.css` | Modified | Scope native scrollbar hiding to desktop/tablet (`>= 768px`) |
| `src/lib/components/body/scroll/__styles/scroll-orb.css` | Modified | Hide `.scroll-orb` (`display: none`) on mobile (`<= 767.98px`) |
| `src/lib/components/body/scroll/__logic/scroll-metrics.ts` | Modified | Add `MOBILE_SCROLL_MEDIA_QUERY`, `isMobileScrollViewport()`, and early return in `computeScrollMetrics()` |
| `src/lib/components/body/scroll/scroll.svelte` | Modified | Listen to breakpoint media query changes and clean up active drag state when disabled |
| `AGENTS.md` | Modified | Document desktop/tablet scoping for custom orb scroll |
| `modifications/disable-custom-scroll-on-mobile.md` | Created | Modification log for this change |

## Code Details

- **Scrollbar CSS scoping (`scroll-hiding.css`)**:
  - Wrapped `html, body` and `::-webkit-scrollbar` hiding rules in `@media (min-width: 768px)`.
- **Orb visibility & metrics (`scroll-orb.css`, `scroll-metrics.ts`)**:
  - `.scroll-orb` uses `display: none` under `@media (max-width: 767.98px)`.
  - `computeScrollMetrics()` short-circuits to `INITIAL_SCROLL_METRICS` whenever `isMobileScrollViewport()` matches `'(max-width: 767.98px)'`, pausing wander updates (`isVisible = false`) and drag handlers.
- **Drag cleanup & media listener (`scroll.svelte`)**:
  - `syncMetrics()` calls `stopDragging()` if `!metrics.scrollable && isDragging`, preventing `html.is-orb-scrolling` from remaining active across viewport transitions, and `onMount` subscribes to `window.matchMedia(MOBILE_SCROLL_MEDIA_QUERY)` change events.

## Verification

- `yarn prettier --write src/lib/components/body/scroll/scroll.svelte src/lib/components/body/scroll/__logic/scroll-metrics.ts src/lib/components/body/scroll/__styles/scroll-hiding.css src/lib/components/body/scroll/__styles/scroll-orb.css` — passed (`exit code 0`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check src/lib/components/body/scroll/scroll.svelte src/lib/components/body/scroll/__logic/scroll-metrics.ts src/lib/components/body/scroll/__styles/scroll-hiding.css src/lib/components/body/scroll/__styles/scroll-orb.css` — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`289` server modules / `331` client modules transformed, `exit code 0`).
