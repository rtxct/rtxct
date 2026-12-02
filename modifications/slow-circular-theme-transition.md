# Slower Crisp Circular Theme Transition

## Summary / What Was Done

1. Rolled back the Option 2 feathered radial-mask & glowing ring experiment in `src/app.html` and `src/lib/theme.svelte.ts` back to the crisp `clipPath: circle(...)` View Transition.
2. Slowed the `clipPath` reveal in `src/lib/theme.svelte.ts` from `500ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) to `900ms` with a balanced `cubic-bezier(0.4, 0, 0.2, 1)` easing curve so the circular wave radiates visibly and smoothly from the theme selector button.
3. Updated `AGENTS.md` Section 4.2 with the updated duration and easing values.

## Why

- The crisp `clip-path: circle(...)` reveal looked cleanest, and slowing it down to `900ms` with a more balanced acceleration/deceleration curve (`cubic-bezier(0.4, 0, 0.2, 1)`) removes the overly abrupt initial burst from the circular button.

## Technologies Used

- View Transitions API (`document.startViewTransition`, `::view-transition-new(root)`)
- Web Animations API (`Element.animate` with `clipPath` circle keyframes)
- Svelte 5 (`tick()`)

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/app.html` | Modified | Restored crisp Option 1 `::view-transition-*` CSS rules |
| `src/lib/theme.svelte.ts` | Modified | Restored `clipPath` animation at `900ms` (`cubic-bezier(0.4, 0, 0.2, 1)`) |
| `AGENTS.md` | Modified | Updated Section 4.2 timing & easing documentation |
| `modifications/slow-circular-theme-transition.md` | Created | Documentation log for this timing/rollback update |

## Code Details

In `src/lib/theme.svelte.ts`:

```ts
document.documentElement.animate(
	{
		clipPath: [
			`circle(0px at ${x}px ${y}px)`,
			`circle(${endRadius}px at ${x}px ${y}px)`
		]
	},
	{
		duration: 900,
		easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
		pseudoElement: '::view-transition-new(root)'
	}
);
```

## Verification

- Read and verified `src/lib/theme.svelte.ts`, `src/app.html`, `AGENTS.md` (Section 4.2), and `modifications/slow-circular-theme-transition.md` after editing.
- Shell verification (`yarn check && yarn lint`) was not run due to the sandbox server socket reset seen earlier in this session.
