# Immediate Selector Theme Sync

## Summary / What Was Done

Scoped immediate target-theme `--color-*` CSS custom property updates onto `[data-theme-immediate]` elements at `t = 0ms` when switching themes in `theme.svelte.ts`, and marked the header selector group wrapper in `navbar.svelte` with `data-theme-immediate` so both the theme and language `<Selector>` buttons update their colors immediately alongside the circular wave origin instead of lagging 200ms behind.

## Why

Because the theme wave expands outward from the theme selector button's center (`0px` for the theme button and `~44px` for the adjacent language button), the new background wave reaches both buttons well before `:root`'s staggered `200ms` CSS variable swap. Waiting `200ms` caused both selector buttons (and the closing theme button's surface/border/text transition) to retain the outgoing theme's palette behind the already-expanded wave. Applying the target theme's `--color-*` variables directly onto `[data-theme-immediate]` elements at `t = 0ms` and clearing those inline properties once `:root` updates on `animation.finished` (or in `cancelActiveTransition()`) eliminates the delay cleanly while keeping the `200ms` foreground swap for the rest of the page.

## Technologies Used

- **CSS Custom Property Inheritance & Scoping** — inline `--color-*` properties applied temporarily to `[data-theme-immediate]` override inherited `:root` variables for descendants (`Selector` triggers and menus) during the 900ms transition.
- **TypeScript 6 + Svelte 5** — `ActiveThemeTransition` tracks `targetMode` and `immediateEls` for deterministic cleanup on completion or rapid consecutive theme switches.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/theme.svelte.ts` | Modified | Extended `ActiveThemeTransition` (`targetMode`, `immediateEls`); added optional `target` param to `applyCssVars()`; added `clearCssVars()`; updated `cancelActiveTransition()` and `setMode()` to apply at `0ms` and clear on finish/cancel |
| `src/lib/components/header/navbar.svelte` | Modified | Added `data-theme-immediate` to the selector wrapper `<div class="d-flex align-items-center gap-2 mx-auto" data-theme-immediate>` |
| `AGENTS.md` | Modified | Documented `[data-theme-immediate]` scoping in Sections 4.2 and 4.5 |
| `modifications/immediate-selector-theme-sync.md` | Created | Recorded this modification |

## Code Details

- **`src/lib/theme.svelte.ts`**:
  - `applyCssVars(colors, prefix = '--color', skipBaseBackground = false, target?: HTMLElement)` defaults `target` to `document.documentElement` after the SSR guard.
  - `clearCssVars(colors, target, prefix = '--color')` removes inline `--color-*` properties from `target.style`.
  - In `setMode(value, origin?)`, `document.querySelectorAll<HTMLElement>('[data-theme-immediate]')` elements receive `applyCssVars(themes[value].colors, '--color', false, el)` immediately at `t = 0ms` and are cleaned up on `animation.finished` or via `cancelActiveTransition()`.
- **`src/lib/components/header/navbar.svelte`**:
  - Added `data-theme-immediate` on the container wrapping both the theme `<Selector>` and language `<Selector>`.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`), so automated `svelte-check`, `prettier`, and `eslint` checks could not run in this environment.
- Manually inspected modified regions in `src/lib/theme.svelte.ts`, `src/lib/components/header/navbar.svelte`, and `AGENTS.md` for strict TypeScript types, SSR safety, Prettier conventions (`useTabs: true`, `singleQuote: true`, `printWidth: 100`, no trailing commas), and zero hardcoded colors.
