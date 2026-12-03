# Overlay Mobile Navbar Drawer Without Pushing Content

## Summary / What Was Done

- Wrapped mobile navbar elements inside `.mobile-header-bar` within `src/lib/components/header/navbar/navbar.svelte` and added the `open` state class when `mobileMenuOpen` is true.
- Updated `src/lib/components/header/navbar/__styles/header-shell.css` so `.mobile-header` stays `position: sticky; top: 0;` reserving the closed bar height (`calc(4.65rem + 20px)`), while `.mobile-header-bar` is `position: absolute; top: 0; left: 0; right: 0;` and applies the frosted `68%` `--color-background-base` + `blur(6px)` backdrop when either scrolled or open.
- Updated `AGENTS.md` Section 4.5 to document the overlay behavior of the mobile navbar drawer.

## Why

Opening the mobile navbar drawer at the top of a page previously increased the in-flow height of `.mobile-header`, shifting `.app-content` downward. Making `.mobile-header-bar` an overlay inside a fixed-height sticky shell keeps page layout stable at all scroll positions while maintaining readability with the frosted backdrop when open.

## Technologies Used

- Svelte 5 (`$state`, `slide` transition)
- CSS sticky + absolute overlay positioning (`backdrop-filter: blur(6px)`, `--color-background-base`)

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/lib/components/header/navbar/navbar.svelte` | Modified | Wrap mobile header contents in `.mobile-header-bar` and bind `class:open` |
| `src/lib/components/header/navbar/__styles/header-shell.css` | Modified | Reserve closed height on `.mobile-header` and float `.mobile-header-bar` as an overlay |
| `AGENTS.md` | Modified | Document overlay mobile drawer behavior in Section 4.5 |
| `modifications/mobile-navbar-drawer-overlay.md` | Created | Modification log for this change |

## Code Details

- **Wrapper & state class (`navbar.svelte`)**:
  - `.mobile-header` receives `class:open={mobileMenuOpen}` alongside `class:scrolled={isScrolled}` and contains `.mobile-header-bar`.
- **Overlay layout (`header-shell.css`)**:
  - Under `@media (max-width: 767.98px)`, `.mobile-header` has `height: calc(4.65rem + 20px)` (closed header height) and `flex-shrink: 0`.
  - `.mobile-header-bar` sits at `position: absolute; top: 0; left: 0; right: 0;` with `z-index: 100` inherited from `.mobile-header` and transitions its frosted backdrop on `.mobile-header.scrolled .mobile-header-bar, .mobile-header.open .mobile-header-bar`.

## Verification

- `yarn prettier --write src/lib/components/header/navbar/navbar.svelte src/lib/components/header/navbar/__styles/header-shell.css` — passed (`unchanged`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check src/lib/components/header/navbar/navbar.svelte src/lib/components/header/navbar/__styles/header-shell.css` — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`289` server modules / `331` client modules transformed, `exit code 0`).
