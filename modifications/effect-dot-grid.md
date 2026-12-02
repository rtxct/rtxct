# Particle Effect: Dot Grid

## Summary / What Was Done

Replaced the randomly scattered particle field in `src/lib/components/effect.svelte` with a viewport-centered dot grid (`GRID_SPACING = 54px`), where each dot moves gently within a small `4px`–`10px` radius around its grid point. The mouse shrink circle and outer halo remain unchanged.

## Why

The user asked for a structured grid of dots instead of particles scattered all around the page, with each dot only moving a little around its own position.

## Technologies Used

- **HTML5 2D `<canvas>` (`ctx.arc` + `ctx.fill`)** — draws HiDPI circular dots (`devicePixelRatio <= 2`).
- **Per-dot sinusoidal motion** — independent `freqX` / `freqY` (`0.45`–`0.95` rad/s) and `phaseX` / `phaseY` give each dot its own small orbit around its grid anchor.
- **Theme CSS custom properties + `MutationObserver`** — no hardcoded colors.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/effect.svelte` | Modified | `Particle` now stores `homeX` / `homeY` / `wanderRadius`; added `GRID_SPACING = 54`; replaced `syncParticlePool()` with `rebuildGrid()` (called from `resize()`); dot position = grid anchor + small `cos` / `sin` offset |
| `AGENTS.md` | Modified | Updated Section 4.7 to describe the centered dot grid |
| `modifications/effect-dot-grid.md` | Created | Recorded this modification |

## Code Details

- `rebuildGrid()` computes `cols = floor(width / 54) + 1`, `rows = floor(height / 54) + 1`, and centers the grid with `startX = (width - (cols - 1) * 54) / 2` and `startY = (height - (rows - 1) * 54) / 2`.
- Per-frame position:
  - `x = p.homeX + Math.cos(time * p.freqX + p.phaseX) * p.wanderRadius`
  - `y = p.homeY + Math.sin(time * p.freqY + p.phaseY) * p.wanderRadius`
- Dot style: `baseRadius` `1.3`–`2.0px`, `baseAlpha` `0.28`–`0.54`; mouse shrink (`0.32x` size / `0.35x` alpha at the center) and outer halo (`~2.05x` just outside the border) are unchanged.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; it did not run because the sandbox daemon returned a socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back `src/lib/components/effect.svelte` and `AGENTS.md` Section 4.7 to check types, Prettier formatting, and that there are no hardcoded colors.
