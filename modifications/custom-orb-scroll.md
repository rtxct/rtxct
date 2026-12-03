# Custom Floating Orb Scroll Component

## Summary / What Was Done
Created a custom `<Scroll />` component under `src/lib/components/body/scroll/` (`__logic/`, `__styles/`) and mounted it globally in `src/routes/+layout.svelte`. Native vertical scrollbars are hidden while wheel, touch, keyboard, and draggable orb interactions remain available, showing only a floating orb on scrollable pages.

## Why
Replace the standard vertical browser scrollbar rail with a minimal theme-aware orb (sized smaller than the `36px` navbar/project selector circles) that gently wanders within an even tighter radius (`2.8px`) than the background grid particles (`4px`–`10px`).

## Technologies Used
- Svelte 5 runes (`$state`, `onMount`) & SvelteKit `afterNavigate` (`$app/navigation`)
- Pointer Events (`setPointerCapture` / `releasePointerCapture`), `ResizeObserver`, and `requestAnimationFrame`
- CSS radial gradients & `color-mix()` backed exclusively by `--color-*` theme variables

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/lib/components/body/scroll/scroll.svelte` | Created | Floating draggable/keyboard-accessible scroll orb component |
| `src/lib/components/body/scroll/__logic/scroll-metrics.ts` | Created | Scroll range, travel bounds, pointer-to-scroll mapping, and keyboard delta helpers |
| `src/lib/components/body/scroll/__logic/scroll-wander.ts` | Created | Smooth random-target wander within `ORB_WANDER_RADIUS = 2.8` with drag/reduced-motion pause |
| `src/lib/components/body/scroll/__styles/scroll-hiding.css` | Created | Hides native scrollbars on `html` and `body` |
| `src/lib/components/body/scroll/__styles/scroll-orb.css` | Created | Floating orb positioning (`1.625rem` / `26px`), `--color-*` glow, and hover/drag scale rules |
| `src/lib/locales/en_US.locale.json` | Modified | Added `scroll.ariaLabel` (`"Page scroll control"`) |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added `scroll.ariaLabel` (`"Controle de rolagem da página"`) |
| `src/routes/+layout.svelte` | Modified | Mounted global `<Scroll />` component |
| `AGENTS.md` | Modified | Documented `src/lib/components/body/scroll/` in Sections 3, 4.1, and 4.6 |
| `modifications/custom-orb-scroll.md` | Created | Recorded implementation details and verification output |

## Code Details
- **Orb proportions**: `.scroll-orb-core` is `1.625rem` (`26px`) wide/tall inside a `6px` hit-padding `<button>`, smaller than `.selector-trigger` (`2.25rem` / `36px`), with zero track bar.
- **Wander radius**: `ORB_WANDER_RADIUS = 2.8` (`scroll-wander.ts`), smaller than `grid.ts`'s `4 + Math.random() * 6` particle wander, smoothing back to `(0, 0)` while dragging or under `prefers-reduced-motion: reduce`.
- **Cursor integration**: Because `<Scroll />` renders a semantic `<button type="button">`, `<Cursor />` automatically detects hover without modifying cursor logic.

## Verification
Ran after final edits (`exit code 0`):
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.36s`).
- `yarn prettier --check src/lib/components/body/scroll src/lib/locales src/routes/+layout.svelte`: `All matched files use Prettier code style!` (`Done in 0.39s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 5.19s`).
- `yarn build`: SSR (`✓ built in 491ms`, 285 modules) and client (`✓ built in 342ms`, 327 modules) production builds succeeded (`Done in 2.58s`).
