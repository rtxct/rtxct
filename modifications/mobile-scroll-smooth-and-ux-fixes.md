# Restore Mobile Orb Scroll with Smooth Tracking, Fix Page Blink, and Disable Mobile Scale Animations

## Summary / What Was Done

- **Rolled back mobile orb scroll removal and eliminated teleporting/flicker**:
  - Restored full-viewport native scrollbar hiding in `src/lib/components/body/scroll/__styles/scroll-hiding.css`, restored mobile track offset (`MOBILE_TRACK_TOP_PX = 76`) in `scroll-metrics.ts`, and restored mobile orb positioning (`right: 0.55rem`) in `scroll-orb.css`.
  - Updated `scroll-wander.ts` to pass `dtSeconds` to `onUpdate`, and updated `scroll.svelte` to drive vertical orb movement (`displayOrbTop`) through frame-rate-independent exponential rAF damping (`ORB_FOLLOW_SPEED = 18`) instead of snapping `style.transform` directly inside `scroll`/`resize` listeners (while still snapping 1:1 during active pointer drags and post-navigation placement).
- **Fixed mobile page-change blink**:
  - Updated `src/routes/__logic/page-transition.ts` to freeze inline opacity before cancelling prior animations, hold `opacity = '0'` until the post-navigation DOM swap & scroll reset paint on `requestAnimationFrame`, run `fadeIn` with `fill: 'both'`, and clear inline opacity cleanly after `fadeIn.finished`.
  - Transitioned `backdrop-filter` and `-webkit-backdrop-filter` alongside `background-color` on `.site-header` and `.mobile-header-bar` in `header-shell.css` so closing the mobile drawer fades the backdrop smoothly.
- **Disabled hover grow / active shrink transforms on mobile (`<= 767.98px`)**:
  - Added `@media (max-width: 767.98px)` `transform: none` overrides across all interactive buttons, links, arrows, dots, selector triggers/items, filter clear buttons, L-corner `body-item` frames, project slots, and the scroll orb core.

## Why

- Direct DOM `transform` writes from `scroll` events conflicted with `requestAnimationFrame` wander frames and mobile momentum scrolling, making the orb appear to jump or flicker; unifying position updates inside the rAF loop keeps vertical motion silky smooth.
- Clearing inline `opacity` synchronously while starting WAAPI `fadeIn` and un-blurring `.mobile-header-bar` in one frame caused a single-frame flash on mobile navigation.
- Touch devices exhibit sticky hover states and scale pop on tap; disabling `scale(...)` and corner `translate(...)` transforms under `max-width: 767.98px` gives mobile taps clean, steady feedback.

## Technologies Used

- Svelte 5 (`$state`, `$derived`, `onMount`), SvelteKit 3 (`onNavigate`, `afterNavigate`)
- Web Animations API (`Element.prototype.animate`, `fill: 'both'`), `requestAnimationFrame` exponential damping
- CSS Media Queries (`@media (max-width: 767.98px)`), CSS transitions (`backdrop-filter`)
- TypeScript 6 (`strict: true`)

## Files Changed

| File | Action | Purpose |
| --- | --- | --- |
| `src/lib/components/body/scroll/__styles/scroll-hiding.css` | Modified | Restore scrollbar hiding across all viewports |
| `src/lib/components/body/scroll/__styles/scroll-orb.css` | Modified | Restore mobile orb positioning and disable hover/active core scaling on mobile |
| `src/lib/components/body/scroll/__logic/scroll-metrics.ts` | Modified | Restore mobile track calculation on all viewports |
| `src/lib/components/body/scroll/__logic/scroll-wander.ts` | Modified | Pass `dtSeconds` to `onUpdate` callback |
| `src/lib/components/body/scroll/scroll.svelte` | Modified | Smoothly damp vertical orb position inside rAF loop |
| `src/routes/__logic/page-transition.ts` | Modified | Prevent single-frame opacity flash during route transitions |
| `src/lib/components/header/navbar/__styles/header-shell.css` | Modified | Smoothly transition `backdrop-filter` on header bars |
| `src/lib/components/utils/selector/__styles/selector-trigger.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/lib/components/utils/selector/__styles/selector-menu.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/lib/components/utils/filter/__styles/filter-clear.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/lib/components/utils/button/__styles/button-base.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/lib/components/body/item/__styles/item-animations.css` | Modified | Disable L-corner hover translate on mobile (`<= 767.98px`) |
| `src/lib/components/header/navbar/__styles/internals-button.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/lib/components/header/navbar/__styles/mobile-drawer.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/lib/components/header/logo/__styles/logo-brand.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/lib/components/header/nav-links/__styles/nav-links.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/lib/components/footer/__styles/footer-internals.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/routes/projects/option/__components/project-detail/__styles/project-detail-layout.css` | Modified | Disable back arrow hover/active transform on mobile (`<= 767.98px`) |
| `src/routes/projects/__styles/projects-empty.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/routes/projects/__styles/projects-layout.css` | Modified | Disable project card hover/active scale on mobile (`<= 767.98px`) |
| `src/routes/__styles/home-arrows.css` | Modified | Disable hover/active scale on mobile (`<= 767.98px`) |
| `src/routes/__styles/home-slide.css` | Modified | Disable Skip button hover/active scale on mobile (`<= 767.98px`) |
| `src/routes/__styles/home-dots.css` | Modified | Disable dot hover/active scale on mobile (`<= 767.98px`) |
| `AGENTS.md` | Modified | Document active orb scroll + rAF damping in Section 4.6 |
| `modifications/mobile-scroll-smooth-and-ux-fixes.md` | Created | Modification log for this change |

## Code Details

- **Smooth orb tracking (`scroll.svelte`, `scroll-wander.ts`)**:
  - `displayOrbTop` converges exponentially toward `metrics.orbTop` using `1 - Math.exp(-ORB_FOLLOW_SPEED * dtSeconds)` inside the wander rAF tick, snapping directly only during active pointer dragging, initial visibility appearance, or post-navigation placement.
  - Grabbing the orb mid-glide computes `dragGrabOffsetY` from `orbEl.getBoundingClientRect()` so drag takeover has zero jump.
- **Blink-free route transition (`page-transition.ts`)**:
  - Keeps `element.style.opacity = '0'` intact through an rAF paint settle frame after `afterNavigate`, starts WAAPI `fadeIn` with `fill: 'both'`, and clears inline opacity only after `fadeIn.finished` resolves.

## Verification

- `yarn prettier --write` (on all 23 modified files) — passed (`unchanged`, `exit code 0`).
- `yarn run check` (`svelte-kit sync && svelte-check --tsconfig ./tsconfig.json`) — passed (`0 errors and 0 warnings`).
- `yarn prettier --check` (on all 23 modified files) — passed (`All matched files use Prettier code style!`).
- `yarn eslint .` — passed (`exit code 0`).
- `yarn build` (`vite build`) — passed (`289` server modules / `331` client modules transformed, `exit code 0`).
