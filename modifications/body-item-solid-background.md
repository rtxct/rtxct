# Body Item Solid Main Background

## Summary / What Was Done

Added `background-color: var(--color-background-base)` and a smooth `background-color` transition to `.body-item` in `src/lib/components/body/item.svelte` so the reusable body content box occludes the `<Effect />` background particles behind text for improved readability, and updated `src/lib/theme.svelte.ts` so `--color-background-base` updates in sync with foreground text colors during theme transitions.

## Why

The global `<Effect />` canvas renders behind normal page flow (`z-index: -1`), causing moving dots to appear directly behind the body copy inside `<Item>`. Giving `.body-item` the page's main base background (`--color-background-base`) hides particles inside the text frame cleanly. Because `theme.setMode` previously deferred updating `--color-background-base` until the end of the `900ms` wave while text switched at `200ms`, pinning `document.documentElement.style.backgroundColor` instead of `--color-background-base` lets `<html>` keep the outgoing backdrop behind `div[data-theme-wave]` (`z-index: -2`) while `.body-item` transitions alongside text at `200ms`.

## Technologies Used

- **CSS Custom Properties & Transitions** — `--color-background-base` with `transition: background-color 0.3s ease` and `@media (prefers-reduced-motion: reduce)` reset.
- **TypeScript / Web Animations API (`theme.svelte.ts`)** — inline `html` `backgroundColor` pinning during `900ms` wave playback with cleanup on completion or cancellation.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/body/item.svelte` | Modified | Added `background-color: var(--color-background-base)` and `transition: background-color 0.3s ease` to `.body-item`, plus reduced-motion rule |
| `src/lib/theme.svelte.ts` | Modified | Removed `skipBaseBackground`; pinned/cleared `document.documentElement.style.backgroundColor` during active theme transitions so `:root` variables update together at `200ms` |
| `AGENTS.md` | Modified | Updated Sections 4.2 and 4.6 |
| `modifications/body-item-solid-background.md` | Created | Recorded this modification |

## Code Details

- **`.body-item` (`src/lib/components/body/item.svelte`)**:
  - Uses `background-color: var(--color-background-base);` and `transition: background-color 0.3s ease;` (cleared under `@media (prefers-reduced-motion: reduce)`).
- **`theme.svelte.ts`**:
  - `applyCssVars(colors, prefix = '--color', target?: HTMLElement)` always updates all theme variables, including `--color-background-base`, on `:root` at `200ms`.
  - `setMode()` sets `root.style.backgroundColor = currentBaseBg` for the duration of `waveEl.animate(...)` and clears it in both `cancelActiveTransition()` and `animation.finished`.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back `src/lib/components/body/item.svelte`, `src/lib/theme.svelte.ts`, and `AGENTS.md` Sections 4.2 and 4.6 to confirm strict TypeScript types, Prettier formatting (`useTabs: true`, `singleQuote: true`, `printWidth: 100`, no trailing commas), and zero hardcoded colors.
