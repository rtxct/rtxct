# Rollback Body Item Solid Background

## Summary / What Was Done

Rolled back the solid `var(--color-background-base)` fill and `background-color` transition added to `.body-item` in `src/lib/components/body/item.svelte`, and restored the previous `skipBaseBackground` logic in `src/lib/theme.svelte.ts`.

## Why

The user preferred `.body-item` transparent over the background particle grid rather than framed inside a solid background box.

## Technologies Used

- **CSS** — restored `.body-item` transparency in `item.svelte`.
- **TypeScript / Web Animations API (`theme.svelte.ts`)** — restored `skipBaseBackground` pinning of `--color-background-base` during the `900ms` wave animation.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/body/item.svelte` | Modified | Removed `background-color: var(--color-background-base)` and `transition: background-color 0.3s ease` from `.body-item` and `.body-item,` from the reduced-motion rule |
| `src/lib/theme.svelte.ts` | Modified | Restored `skipBaseBackground` parameter in `applyCssVars()` and `--color-background-base` pinning in `setMode()`, removing `root.style.backgroundColor` pinning/removal |
| `AGENTS.md` | Modified | Restored Sections 4.2 and 4.6 to document the transparent `.body-item` and `skipBaseBackground` behavior |
| `modifications/rollback-body-item-solid-background.md` | Created | Recorded this rollback |

## Code Details

- `src/lib/components/body/item.svelte`: `.body-item` leaves its background unset (transparent) so the `<Effect />` canvas remains visible behind the text.
- `src/lib/theme.svelte.ts`: `applyCssVars(colors, prefix = '--color', skipBaseBackground = false, target?: HTMLElement)` skips `--color-background-base` at the `200ms` swap and commits it on `animation.finished`.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back `src/lib/components/body/item.svelte`, `src/lib/theme.svelte.ts`, and `AGENTS.md` Sections 4.2 and 4.6 to verify exact restoration and Prettier formatting.
