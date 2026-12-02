# Particle Effect: Anchored Wandering Dots

## Summary / What Was Done

Updated `src/lib/components/effect.svelte` so particles render as higher-density filled circular dots (`180`–`520`) that wander locally around normalized viewport anchors in independent random directions and shrink less aggressively under the cursor (`0.32x` size / `0.35x` alpha floor).

## Why

Global capsule flow-field particles covered too much travel distance across the screen and became nearly invisible under the mouse. Switching to circular dots anchored to local coordinates preserves an organic ambient shimmer across all pages while keeping each dot near its home position and maintaining gentle visibility inside the cursor's circular shrink zone.

## Technologies Used

- **HTML5 2D `<canvas>` (`ctx.arc` + `ctx.fill`)** — renders crisp circular dots scaled cleanly across HiDPI (`devicePixelRatio <= 2`) displays.
- **Dual-Harmonic Sinusoidal Motion** — drives independent local `X`/`Y` wander offsets (`8px`–`22px` amplitude, `0.35`–`0.85` rad/s frequencies) around normalized anchors `(normX, normY)`.
- **Theme CSS Custom Properties + `MutationObserver`** — keeps zero hardcoded colors and stays automatically synchronized with active theme swaps.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/effect.svelte` | Modified | Switched `Particle` to local anchored wander (`normX`/`normY`, `wanderX`/`wanderY`, `freqX`/`freqY`, `phaseX`/`phaseY`), raised density (`180`–`520`), softened hover shrink (`0.32x` size / `0.35x` alpha), removed swirl, and rendered circles with `ctx.arc` |
| `AGENTS.md` | Modified | Updated Section 4.7 to describe anchored dots, higher particle density, and softer hover shrink |
| `modifications/effect-dots-local-wander.md` | Created | Recorded this modification |

## Code Details

- **Particle Model & Pool (`src/lib/components/effect.svelte`)**:
  - Normalized home coordinates `normX`/`normY` keep dot distribution proportional across viewport resizes.
  - Pool target scales with viewport area via `Math.round(Math.min(520, Math.max(180, (width * height) / 4200)))`.
- **Hover Circle Response (`src/lib/components/effect.svelte`)**:
  - Smoothstep interior falloff sets `targetSize = 0.32 + 0.68 * innerFalloff + 0.22 * rimBand` and `targetAlpha = 0.35 + 0.65 * innerFalloff + 0.18 * rimBand`, keeping dots softly visible at `0.32x` radius inside the circle center.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`), so automated `svelte-check`, `prettier`, and `eslint` runs could not complete here.
- Manually inspected `src/lib/components/effect.svelte` and `AGENTS.md` Section 4.7 for strict TypeScript types, Prettier formatting (`useTabs: true`, `singleQuote: true`, `printWidth: 100`, no trailing commas), zero hardcoded colors, and clean teardown.
