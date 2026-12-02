# Sticky Navbar Across All Viewports

## Summary / What Was Done

Made both the desktop/tablet navbar (`.site-header`) and the mobile top bar with its collapsible drawer (`.mobile-header`) sticky at the top of the viewport (`position: sticky; top: 0; z-index: 100;`) across all screen sizes, adding a theme-aware frosted backdrop once the page scrolls past `8px`.

## Why

Scrolling down longer pages previously moved the navigation bar off-screen. Keeping `.site-header` and `.mobile-header` sticky guarantees persistent access to routes, theme switching, and language controls on desktop, tablet, and mobile while keeping the bar transparent when at the very top of the page.

## Technologies Used

- **CSS Sticky Positioning (`position: sticky; top: 0; z-index: 100;`)** — keeps headers pinned below `<Cursor />` (`z-index: 9999`) and above page content without altering layout flow heights.
- **Svelte 5 Runes (`$state`, `onMount`) + Theme CSS Custom Properties** — tracks `window.scrollY > 8` (`isScrolled`) and applies `color-mix(in srgb, var(--color-background-base) 82%, transparent)` with `backdrop-filter: blur(10px)` and subtle `--color-border-subtle` divider, with zero hardcoded colors.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/header/navbar.svelte` | Modified | Added `isScrolled` scroll listener (`onMount` + `<svelte:window onscroll>`), sticky positioning (`z-index: 100`), `.scrolled` translucent frosted backdrop, and reduced-motion transition reset |
| `AGENTS.md` | Modified | Updated Section 4.5 to document sticky header positioning and `.scrolled` backdrop |
| `modifications/sticky-navbar-all-viewports.md` | Created | Recorded this modification |

## Code Details

- Transparent `border-bottom: 1px solid transparent` on `.site-header` and `.mobile-header` avoids vertical layout shifts when `.scrolled` activates.
- Keeping the header transparent when `scrollY <= 8` ensures the circular `div[data-theme-wave]` theme wipe and `<Effect />` dot grid remain uninterrupted at rest.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back modified regions in `src/lib/components/header/navbar.svelte` and `AGENTS.md` Section 4.5 to confirm Prettier formatting (`useTabs: true`, `singleQuote: true`, `printWidth: 100`), strict TypeScript types, and zero hardcoded colors.
