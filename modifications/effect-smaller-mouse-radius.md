# Particle Effect: Smaller Mouse Radius

## Summary / What Was Done

Made the mouse zones in `src/lib/components/effect.svelte` smaller: the inner zone that shrinks dots and the outer halo that enlarges them. Both scale off `circleRadius`, so I lowered its formula from `Math.min(280, Math.max(190, Math.min(width, height) * 0.28))` to `Math.min(170, Math.max(110, Math.min(width, height) * 0.17))`, about 60% of the previous size.

## Why

The user asked for both zones near the mouse (shrinking and enlarging) to be smaller.

## Technologies Used

- **HTML5 2D `<canvas>`**: the shrink falloff (`innerFalloff`) and the outer halo (`halo`, peaking at `normDist = 1.05`) are both measured relative to `circleRadius`. Lowering that one value shrinks both zones together and keeps their shape.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/effect.svelte` | Modified | Lowered `circleRadius` in both the initial value and `resize()` (clamp `110`–`170px`, `0.17` of the smaller viewport side) |
| `AGENTS.md` | Modified | Updated the Section 4.7 radius range from `190`–`280px` to `110`–`170px` |
| `modifications/effect-smaller-mouse-radius.md` | Created | Recorded this modification |

## Code Details

- `circleRadius = Math.min(170, Math.max(110, Math.min(width, height) * 0.17));`
- The size multipliers are unchanged: `0.32x` at the center and a `~2.05x` halo peak. Only the area they cover is smaller.

## Verification

- Ran `yarn check && yarn lint` via `run_command`. It did not run because the sandbox returned a socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back the changed lines to confirm both `circleRadius` assignments were updated.
