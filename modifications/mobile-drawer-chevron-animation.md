# Mobile Drawer Double-Chevron Cascade Animation

## Summary / What Was Done

Added a staggered fade-in/fade-out cascading animation (`@keyframes chevron-cascade`) to the two chevron paths inside the mobile top drawer toggle button in `src/lib/components/header/navbar.svelte`, creating continuous directional motion downward when closed and upward when opened.

## Why

Animating the two stacked chevrons in sequence gives subtle visual affordance for opening and closing the mobile top drawer.

## Technologies Used

- **CSS Keyframes (`@keyframes chevron-cascade`)** — loops opacity from `0.15` -> `1` (`40%`) -> `0.15` (`75%–100%`) over `1.6s` with a `0.35s` offset between `.chevron-first` and `.chevron-second`, automatically disabled with `opacity: 1` under `@media (prefers-reduced-motion: reduce)`.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/header/navbar.svelte` | Modified | Added `.chevron-line` / `.chevron-first` / `.chevron-second` classes to the double-chevron paths, added `@keyframes chevron-cascade`, and reset animation/opacity in `prefers-reduced-motion` |
| `modifications/mobile-drawer-chevron-animation.md` | Created | Recorded this modification |

## Code Details

- `.drawer-chevron.open` rotates the entire SVG `180deg`, so `.chevron-first` (`0s` delay) -> `.chevron-second` (`0.35s` delay) cascades downward while collapsed and upward while expanded.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back the modified lines of `src/lib/components/header/navbar.svelte` to verify Prettier formatting and reduced-motion styles.
