# Home Carousel Double-Arrow Cascade Animation

## Summary / What Was Done

Upgraded the left and right carousel navigation arrows (`arrowIcon`) in `src/routes/+page.svelte` to double chevrons paired with a staggered fade-in/fade-out cascade animation matching the mobile top drawer chevron animation.

## Why

Adding a second chevron to each side arrow and animating them sequentially gives directional motion cues (`<` flowing left for previous, `>` flowing right for next) consistent with the header drawer toggle.

## Technologies Used

- **SVG & CSS Keyframes (`@keyframes arrow-cascade`)** — fades `.arrow-chevron-first` (`0s` delay) and `.arrow-chevron-second` (`0.35s` delay) between `0.15` and `1` opacity over `1.6s`, with `@media (prefers-reduced-motion: reduce)` resetting opacity to `1` and disabling the animation.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/routes/+page.svelte` | Modified | Replaced single `<path>` in `arrowIcon` with `.arrow-chevron-first` and `.arrow-chevron-second` paths, added `@keyframes arrow-cascade`, and disabled animation under `prefers-reduced-motion` |
| `modifications/home-double-arrow-animation.md` | Created | Recorded this modification |

## Code Details

- **Previous (`dir === 'prev'`)**: cascades inward-to-outward (`M 18 7 L 13 12 L 18 17` -> `M 11 7 L 6 12 L 11 17`).
- **Next (`dir === 'next'`)**: cascades inward-to-outward (`M 6 7 L 11 12 L 6 17` -> `M 13 7 L 18 12 L 13 17`).

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back modified sections in `src/routes/+page.svelte` to verify Prettier formatting (`useTabs: true`, `singleQuote: true`, `printWidth: 100`) and reduced-motion rules.
