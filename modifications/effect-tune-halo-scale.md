# Particle Effect: Tune Outer Halo Scale

## Summary / What Was Done

Raised the outer halo expansion around the cursor shrink border in `src/lib/components/effect.svelte` to a balanced midpoint (`~1.78x` peak radius and `1.35x` alpha cap), while keeping `GRID_SPACING = 76` unchanged.

## Why

Lowering the halo scale from `~2.05x` to `~1.48x` toned the border ring down slightly too far; setting the multiplier to `0.78` (`~1.78x` peak) makes the enlarged outer ring clearly noticeable without overpowering surrounding text.

## Technologies Used

- **HTML5 2D `<canvas>`** — scales dot radii and opacity smoothly relative to pointer distance using `innerFalloff` and `halo`.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/effect.svelte` | Modified | Adjusted `targetSize` halo multiplier from `0.48` to `0.78` (`~1.78x` peak), `targetAlpha` halo multiplier from `0.22` to `0.28`, and `alphaScale` cap from `1.25` to `1.35` |
| `AGENTS.md` | Modified | Updated Section 4.7 outer halo peak to `~1.78x` |
| `modifications/effect-tune-halo-scale.md` | Created | Recorded this modification |

## Code Details

- `const targetSize = 0.32 + 0.68 * innerFalloff + 0.78 * halo;`
- `const targetAlpha = 0.35 + 0.65 * innerFalloff + 0.28 * halo;`
- `alphaScale = Math.min(1.35, 1 + (targetAlpha - 1) * presence);`

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back the modified lines in `src/lib/components/effect.svelte` and `AGENTS.md` Section 4.7 to verify exact values and Prettier formatting.
