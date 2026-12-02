# Circular View-Transition Theme Animation

## Summary / What Was Done

1. Added `ThemeTransitionOrigin` (`{ x: number; y: number }`) and `theme.setMode(value, origin?)` in `src/lib/theme.svelte.ts` using the View Transitions API (`document.startViewTransition`) and Web Animations API (`clipPath: circle(...)`) to radiate the new theme outward from the clicked button's center to the farthest viewport corner (`500ms`, `cubic-bezier(0.22, 1, 0.36, 1)`).
2. Added `::view-transition-*` layering rules and `html[data-theme-transitioning]` transition suppression in `src/app.html` so old/new snapshots do not cross-fade or capture mid-transition CSS colors.
3. Added `view-transition-name: custom-cursor;` to `.cursor-canvas` in `src/lib/components/cursor.svelte` so the custom cursor stays above the `root` wipe layer instead of getting clipped or duplicated.
4. Updated `src/lib/components/header/selector.svelte` to export `SelectorOrigin`, measure `.selector-trigger`'s center coordinates via `getBoundingClientRect()`, close the menu first, and pass `origin` as the second argument to `onSelect(nextValue, origin)`.
5. Wired `onSelect={(mode, origin) => theme.setMode(mode, origin)}` on the theme `<Selector>` in `src/lib/components/header/navbar.svelte`.
6. Updated `AGENTS.md` (Sections 4.1, 4.2, 4.4, 4.5) to document the circular theme transition and `SelectorOrigin`.

## Why

- **Visual feedback matching `awww --transition-type center`**: Using `document.startViewTransition` with an expanding `clip-path: circle(...)` centered on the theme selector button creates a crisp, GPU-composited pixel wipe across the whole page with zero extra packages.
- **Clean snapshots**: Waiting one Svelte `tick()` lets the dropdown close before the old-theme snapshot is taken, and `data-theme-transitioning` prevents CSS color transitions from capturing intermediate frames in the new snapshot.
- **Accessibility & compatibility**: Falls back instantly to `theme.mode = value` when `prefers-reduced-motion: reduce` is enabled or `document.startViewTransition` is unavailable.

## Technologies Used

- View Transitions API (`document.startViewTransition`, `::view-transition-old(root)`, `::view-transition-new(root)`, `view-transition-name`)
- Web Animations API (`Element.animate` with `clipPath` circle keyframes)
- Svelte 5 (`tick()`, `$state`, `bind:this`)
- TypeScript 6 (`ThemeTransitionOrigin`, `SelectorOrigin`)

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/theme.svelte.ts` | Modified | Added `ThemeTransitionOrigin` and `theme.setMode(value, origin?)` |
| `src/app.html` | Modified | Added `::view-transition-*` rules for `root` and `custom-cursor` plus transition suppression |
| `src/lib/components/cursor.svelte` | Modified | Added `view-transition-name: custom-cursor;` on `.cursor-canvas` |
| `src/lib/components/header/selector.svelte` | Modified | Exported `SelectorOrigin` and passed trigger center coordinates to `onSelect` |
| `src/lib/components/header/navbar.svelte` | Modified | Switched theme `<Selector>` `onSelect` to `theme.setMode(mode, origin)` |
| `AGENTS.md` | Modified | Documented circular theme transition in Sections 4.1, 4.2, 4.4, and 4.5 |
| `modifications/circular-theme-transition.md` | Created | Documentation log for this change |

## Code Details

- **Circular reveal animation in `src/lib/theme.svelte.ts`**:

```ts
const x = origin?.x ?? window.innerWidth / 2;
const y = origin?.y ?? window.innerHeight / 2;
const endRadius = Math.hypot(
	Math.max(x, window.innerWidth - x),
	Math.max(y, window.innerHeight - y)
);

document.documentElement.animate(
	{
		clipPath: [
			`circle(0px at ${x}px ${y}px)`,
			`circle(${endRadius}px at ${x}px ${y}px)`
		]
	},
	{
		duration: 500,
		easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
		pseudoElement: '::view-transition-new(root)'
	}
);
```

## Verification

- Read and verified `theme.svelte.ts`, `app.html`, `cursor.svelte`, `selector.svelte`, `navbar.svelte`, `AGENTS.md`, and `modifications/circular-theme-transition.md` after editing.
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
