# Navbar: Remove Scrolled Bottom Border

## Summary / What Was Done

Removed the bottom border and `border-color` transition from `.site-header` and `.mobile-header` in `src/lib/components/header/navbar.svelte`, keeping only the translucent frosted `--color-background-base` backdrop when scrolled (`window.scrollY > 8`) and full transparency at the top.

## Why

The user requested no visible bottom border line on the sticky header so scrolled pages transition with a clean edge.

## Technologies Used

- **CSS Custom Properties & Transitions** — `background-color` + `backdrop-filter: blur(10px)` via `.scrolled` state in `navbar.svelte`.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/header/navbar.svelte` | Modified | Removed `border-bottom`, `border-color` transition, and `border-bottom-color` from `.site-header` / `.mobile-header` and `.scrolled` |
| `AGENTS.md` | Modified | Removed `--color-border-subtle` reference from Section 4.5 `isScrolled` description |
| `modifications/navbar-remove-scrolled-border.md` | Created | Recorded this modification |

## Code Details

- `.site-header` and `.mobile-header` transition `background-color 0.25s ease` cleanly between `transparent` (when `scrollY <= 8`) and `color-mix(in srgb, var(--color-background-base) 82%, transparent)` (when `.scrolled` is active).

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back the modified styles in `src/lib/components/header/navbar.svelte` and line 165 of `AGENTS.md` to verify Prettier formatting (`useTabs: true`, `singleQuote: true`).
