# Responsive Tablet and Mobile Layout

## Summary / What Was Done

Added responsive tablet (`768px`–`991.98px`) and mobile (`< 768px`) layouts across the header (`navbar.svelte`), footer (`footer.svelte`), body frame (`item.svelte`), and home showcase (`+page.svelte`), preserving desktop visuals and all existing animations (corner bar intro fade-in/outward hover, live typewriter, slide transitions, particle background, and circular theme wave).

## Why

The site needed to adapt cleanly across desktop, tablet, and mobile viewports: tablet retains the desktop layout with tightened spacing so controls never wrap or crowd, while mobile switches to a centered-logo top drawer toggled by a double-chevron button, gathers `Internals` above the copyright footer, and compresses the home body vertically for portrait screens.

## Technologies Used

- **Svelte 5 & Svelte Transitions (`slide`, `fly`)** — smooth height drawer reveal (`260ms`, disabled under `prefers-reduced-motion: reduce`) and compressed portrait slide transitions.
- **CSS Grid & Responsive Media Queries (`991.98px`, `767.98px`)** — single-markup responsive reflow via CSS `grid-template-areas` (`'prev item next' / '. dots .'` -> `'item item item' / 'prev dots next'`) and 2-column mobile nav grid.
- **Theme CSS Variables & i18n JSON Dictionaries** — localized drawer ARIA strings (`openMenu`, `closeMenu`) in `en_US.locale.json` and `pt_BR.locale.json`, zero hardcoded colors or copy.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/locales/en_US.locale.json` | Modified | Added `navbar.aria.openMenu` and `navbar.aria.closeMenu` |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added localized `navbar.aria.openMenu` and `navbar.aria.closeMenu` |
| `src/lib/components/header/navbar.svelte` | Modified | Added tablet spacing adjustments (`<= 991.98px`, `white-space: nowrap`) and mobile centered-logo top drawer (`<= 767.98px`) with 2-row nav grid, `data-theme-immediate` selectors (`mobile-theme` / `mobile-locale`), and rotating double-chevron toggle button |
| `src/lib/components/footer/footer.svelte` | Modified | Stacked footer vertically and added mobile-only `.footer-internals` button above `.footer-copy` |
| `src/lib/components/body/item.svelte` | Modified | Tuned tablet padding (`1.75rem 2rem`) and compact mobile padding/corners (`--corner-offset: 8px`) while keeping intro & hover animations intact |
| `src/routes/+page.svelte` | Modified | Refactored `.carousel-stage` into responsive CSS Grid (`grid-template-areas`) placing arrows beside dots on portrait mobile with compressed vertical sizing and `overflow-x: clip` |
| `AGENTS.md` | Modified | Updated Sections 4.5, 4.6, and 4.8 for desktop, tablet, and mobile behavior |
| `modifications/responsive-tablet-mobile-layout.md` | Created | Recorded this modification |

## Code Details

- **Separate Selector Keys (`navbar.svelte`)**: Expanded `openMenu` to `'theme' | 'locale' | 'mobile-theme' | 'mobile-locale' | null` so hidden desktop selectors and visible mobile selectors never interfere with `<svelte:window onclick>` outside-click dismissal.
- **No Bootstrap `!important` Display Collisions**: Avoided placing Bootstrap `d-flex` / `d-inline-flex` classes on elements whose visibility toggles via `@media` (`mobile-header` and `footer-internals`).
- **Home Carousel Reflow (`+page.svelte`)**: Removed `.carousel-row` and Bootstrap `mt-4 mt-md-5` on `.dots` so CSS Grid `grid-template-areas` and `row-gap` position arrows and pagination dots seamlessly on both wide (`prev item next`) and portrait (`prev dots next` below `item`) layouts.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back every modified and created file (`en_US.locale.json`, `pt_BR.locale.json`, `navbar.svelte`, `footer.svelte`, `item.svelte`, `+page.svelte`, `AGENTS.md`) to confirm strict TypeScript types, Prettier formatting (`useTabs: true`, `singleQuote: true`, `printWidth: 100`, no trailing commas), `resolve(...)` navigation links, and zero hardcoded colors or UI strings.
