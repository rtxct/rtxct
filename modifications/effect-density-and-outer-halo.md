# Particle Effect: Higher Density and Outer Halo

## Summary / What Was Done

Increased dot particle density in `src/lib/components/effect.svelte` (`360`–`1000` dots scaled by viewport area) and replaced the symmetric rim boost with an asymmetric outer halo that scales particles up prominently right outside the mouse shrink border (`~2.05x`) and tapers smoothly back to normal size farther away.

## Why

A denser field creates richer ambient texture while local anchored motion keeps background distraction low. Shaping the hover circle with an asymmetric outer halo highlights the boundary around the cursor's shrink zone before particles return smoothly to baseline dimensions at larger distances.

## Technologies Used

- **HTML5 2D `<canvas>` (`ctx.arc` + `ctx.fill`)** — draws crisp circular dots with hoisted `TAU = Math.PI * 2`.
- **Asymmetric Gaussian + Smoothstep Falloff** — pairs `innerFalloff` (`0.32x` floor inside the shrink zone) with an asymmetric halo (`haloSigma = normDist <= 1.05 ? 0.22 : 0.55`) peaking at `normDist = 1.05`.
- **Theme CSS Custom Properties + `MutationObserver`** — reads `--color-*` variables dynamically with zero hardcoded colors.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/effect.svelte` | Modified | Hoisted `TAU`; raised pool range to `360`–`1000` (`(width * height) / 2100`); updated shrink/halo curve to `~2.05x` peak right outside the border and smooth outer taper |
| `AGENTS.md` | Modified | Updated Section 4.7 with the `360`–`1000` pool range and asymmetric outer halo curve |
| `modifications/effect-density-and-outer-halo.md` | Created | Recorded this modification |

## Code Details

- **Particle Pool (`src/lib/components/effect.svelte`)**:
  - `targetCount = Math.round(Math.min(1000, Math.max(360, (width * height) / 2100)))`.
- **Asymmetric Outer Halo (`src/lib/components/effect.svelte`)**:
  - `innerT = Math.min(1, normDist / 1.05)` smoothly tapers dots down to `0.32x` radius / `0.35x` alpha inside the cursor zone.
  - `haloSigma = normDist <= 1.05 ? 0.22 : 0.55` produces a sharp rise at the outer edge of the shrink radius (`~2.05x` peak size, `1.45x` capped alpha scale) and a gradual return to `1.0x` normal size farther away.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`), so automated `svelte-check`, `prettier`, and `eslint` checks could not complete here.
- Manually inspected `src/lib/components/effect.svelte` and `AGENTS.md` Section 4.7 for strict TypeScript types, Prettier formatting (`useTabs: true`, `singleQuote: true`, `printWidth: 100`, no trailing commas), and zero hardcoded colors.
