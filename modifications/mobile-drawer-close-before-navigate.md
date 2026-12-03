# Synchronously Close Mobile Navbar Drawer Before Navigating

## Summary / What Was Done

- **Delayed navigation until mobile drawer closes completely (`navbar.svelte`, `mobile-drawer.ts`)**:
  - Updated `handleMobileLinkClick` on mobile `<Logo>` and `<NavLinks variant="mobile">` links to prevent immediate navigation when `mobileMenuOpen` is true, close the drawer first, wait for `#mobile-nav-drawer`'s `slide` `onoutroend` (with a `getDrawerDuration() + 40` ms safety timer and a 1-frame `requestAnimationFrame` paint settle), and only then invoke `goto(resolve(...))`.
  - Updated `mobile-drawer.ts` with `DRAWER_TRANSITION_MS = 200` and `isPrimaryNavigationClick(event)`, and aligned `.site-header` and `.mobile-header-bar` backdrop/background transition durations to `0.2s` in `header-shell.css`.
- **Propagated typed click arguments (`logo-props.ts`, `nav-links.svelte`)**:
  - Updated `LogoProps.onclick` to `(event: MouseEvent) => void` and `NavLinks` `onNavigate` to `(event: MouseEvent, route: NavRoute) => void`, forwarding each link's `MouseEvent` and static `NavRoute`.

## Why

Tapping a link inside `#mobile-nav-drawer` previously collapsed `.mobile-header-bar` (which uses `backdrop-filter: blur(6px)`) at the same time as the page fade-out/fade-in transition. Mobile WebKit/Blink compositors cached a snapshot of the old page inside the collapsing blur layer, showing a ghost flash of the previous page while the drawer finished closing. Closing the drawer cleanly before triggering navigation eliminates that compositing overlap.

## Technologies Used

- Svelte 5 (`slide` transition, `onoutroend`, `$state`)
- SvelteKit 3 (`goto`, `onNavigate`, `resolve`, `$app/state`)
- TypeScript 6 (`strict: true`), `requestAnimationFrame`

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/lib/components/header/logo/__logic/logo-props.ts` | Modified | Pass `MouseEvent` to `LogoProps.onclick` |
| `src/lib/components/header/nav-links/nav-links.svelte` | Modified | Forward `(event, route)` from mobile nav links to `onNavigate` |
| `src/lib/components/header/navbar/__logic/mobile-drawer.ts` | Modified | Export `DRAWER_TRANSITION_MS = 200` and `isPrimaryNavigationClick` |
| `src/lib/components/header/navbar/__styles/header-shell.css` | Modified | Align `.site-header` and `.mobile-header-bar` transition to `0.2s` |
| `src/lib/components/header/navbar/navbar.svelte` | Modified | Close drawer cleanly (`onoutroend` + 1 rAF) before navigating via `goto(resolve(...))` |
| `modifications/mobile-drawer-close-before-navigate.md` | Created | Modification log for this change |

## Code Details

- `handleMobileLinkClick(event, route)` calls `event.preventDefault()` on primary left-clicks while `mobileMenuOpen` is true, closes the drawer, stores `pendingRoute`, and schedules `flushPendingNavigation(token)` on `#mobile-nav-drawer` `onoutroend` (or fallback timer), which waits 1 `requestAnimationFrame` before calling `navigateToRoute(route)`.
- Re-opening/toggling the drawer, pressing `Escape`, navigating externally, or unmounting clears `pendingNavTimer` / `pendingNavFrame` via `cancelPendingNavigation()`.

## Verification

- `yarn prettier --write src/lib/components/header/logo/__logic/logo-props.ts src/lib/components/header/nav-links/nav-links.svelte src/lib/components/header/navbar/__logic/mobile-drawer.ts src/lib/components/header/navbar/__styles/header-shell.css src/lib/components/header/navbar/navbar.svelte` — passed (`unchanged`, `exit code 0`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check src/lib/components/header/logo/__logic/logo-props.ts src/lib/components/header/nav-links/nav-links.svelte src/lib/components/header/navbar/__logic/mobile-drawer.ts src/lib/components/header/navbar/__styles/header-shell.css src/lib/components/header/navbar/navbar.svelte` — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`289` server modules / `331` client modules transformed, `exit code 0`).
