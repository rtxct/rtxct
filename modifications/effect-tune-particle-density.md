# Particle Effect: Tune Particle Density

## Summary / What Was Done

Dialed back the particle pool target slightly in `src/lib/components/effect.svelte` (`260`–`720` dots scaled by viewport area).

## Why

The previous `360`–`1000` range was slightly too crowded; lowering the density formula (`(width * height) / 3000`, clamped to `260`–`720`) balances background texture cleanly behind foreground typography.

## Technologies Used

- **HTML5 2D `<canvas>`** — dynamically resizes the active particle pool via `syncParticlePool()`.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/effect.svelte` | Modified | Updated `targetCount` in `syncParticlePool()` to `Math.round(Math.min(720, Math.max(260, (width * height) / 3000)))` |
| `AGENTS.md` | Modified | Updated Section 4.7 pool range from `360`–`1000` to `260`–`720` |
| `modifications/effect-tune-particle-density.md` | Created | Recorded this modification |

## Code Details

- Changed `syncParticlePool()` formula from `(width * height) / 2100` (`[360, 1000]`) to `(width * height) / 3000` (`[260, 720]`).

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Manually read back the modified lines in `src/lib/components/effect.svelte` and `AGENTS.md` to confirm Prettier formatting (`printWidth: 100`, tabs, single quotes, no trailing commas) and documentation consistency.
