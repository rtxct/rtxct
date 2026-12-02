# Particle Effect: Wider Grid Spacing and Softer Halo Scale

## Summary / What Was Done

Increased dot grid spacing in `src/lib/components/effect.svelte` (`GRID_SPACING` from `54px` to `76px`) and toned down the outer halo scale-up just outside the mouse shrink border (`~1.48x` peak size / `1.25x` alpha cap instead of `~2.05x` / `1.45x`).

## Why

Wider grid spacing makes the background cleaner behind body text without needing an opaque box, and reducing the outer halo boost keeps enlarged border dots subtle rather than overpowering.

## Technologies Used

- **HTML5 2D `<canvas>`** — dynamically recalculates grid anchors on resize using `GRID_SPACING` and scales particle sizes per frame relative to pointer distance.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/effect.svelte` | Modified | Updated `GRID_SPACING` to `76`; reduced `targetSize` halo multiplier to `0.48`, `targetAlpha` halo multiplier to `0.22`, and `alphaScale` cap to `1.25` |
| `AGENTS.md` | Modified | Updated Section 4.7 with `GRID_SPACING = 76px` and `~1.48x` outer halo peak |
| `modifications/effect-grid-spacing-and-halo-scale.md` | Created | Recorded this modification |

## Code Details

- `const GRID_SPACING = 76;` spreads grid anchors across wider `76px × 76px` cells.
- `const targetSize = 0.32 + 0.68 * innerFalloff + 0.48 * halo;` limits peak outer-border expansion to `~1.48x` base radius.
- `const targetAlpha = 0.35 + 0.65 * innerFalloff + 0.22 * halo;` and `alphaScale = Math.min(1.25, ...)` soften opacity emphasis along the outer ring.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back the modified lines in `src/lib/components/effect.svelte` and `AGENTS.md` Section 4.7 to verify Prettier formatting and values.
