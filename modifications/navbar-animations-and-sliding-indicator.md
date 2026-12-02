# Navbar Hover/Click Scale Animations & Sliding Active Indicator

## Summary / What Was Done

1. Added tactile hover scale-up and click (`:active`) scale-down animations across all header interactive elements:
   - In `src/lib/components/header/navbar.svelte`: `.logo`, `.site-nav-link`, and `.internals` scale to `1.06` on `:hover` and `0.95` on `:active` (with `:active` declared after `:hover` so press feedback overrides hover).
   - In `src/lib/components/header/selector.svelte`: `.selector-trigger` scales to `1.08` on `:hover` and `0.94` on `:active`, and `.selector-item` scales to `1.04` on `:hover` and `0.96` on `:active`.
   - Added `@media (prefers-reduced-motion: reduce)` guards in both components.
2. Replaced the static `.site-nav-link.active::after` pseudo-element in `src/lib/components/header/navbar.svelte` with a single shared `.nav-indicator` element inside `<nav>` that smoothly slides (`translateX` + `width`) to whichever route (`Home`, `Projects`, `Contact`) is active.
3. Updated `AGENTS.md` Section 4.5 to document the sliding indicator and scale micro-interactions.

## Why

- **Tactile feedback**: Subtle scale transitions on hover and press make the logo, navigation links, `Internals` button, circular selector triggers, and dropdown items feel responsive without shifting surrounding layout.
- **Continuous route indicator**: Measuring `el.offsetLeft` and `el.offsetWidth` (which are unaffected by CSS `transform: scale(...)`) after Svelte `tick()`, on `ResizeObserver`, and on `document.fonts.ready` lets the underline bar glide smoothly between links on navigation or language changes without jittering when hovering links or sliding from `0px` on initial load.

## Technologies Used

- Svelte 5 (`$state`, `$derived.by`, `$effect`, `tick()`, `bind:this`)
- Web APIs (`ResizeObserver`, `requestAnimationFrame`, `document.fonts.ready`)
- CSS Transforms & Transitions (`cubic-bezier(0.22, 1, 0.36, 1)`, `prefers-reduced-motion`)

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/header/navbar.svelte` | Modified | Added `.nav-indicator` sliding underline measurement + hover/active scale animations |
| `src/lib/components/header/selector.svelte` | Modified | Added hover/active scale animations on `.selector-trigger` and `.selector-item` |
| `AGENTS.md` | Modified | Documented sliding nav indicator and hover/active scale animations in Section 4.5 |
| `modifications/navbar-animations-and-sliding-indicator.md` | Created | Documentation log for this change |

## Code Details

- **Sliding indicator in `src/lib/components/header/navbar.svelte`**:

```svelte
<span
	class="nav-indicator"
	class:ready={indicatorReady}
	class:visible={indicatorWidth > 0}
	style:transform={`translateX(${indicatorLeft}px)`}
	style:width={`${indicatorWidth}px`}
	aria-hidden="true"
></span>
```

```ts
function measureIndicator(el: HTMLAnchorElement | undefined): void {
	if (!el) {
		indicatorWidth = 0;
		return;
	}
	indicatorLeft = el.offsetLeft;
	indicatorWidth = el.offsetWidth;
}
```

- **Hover & press scale pattern (`.selector-trigger` / `.site-nav-link` / `.logo` / `.internals`)**:

```css
.site-nav-link:hover {
	transform: scale(1.06);
}

.site-nav-link:active {
	transform: scale(0.95);
}
```

## Verification

- Read and verified `navbar.svelte`, `selector.svelte`, `AGENTS.md`, and `modifications/navbar-animations-and-sliding-indicator.md` after editing.
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
