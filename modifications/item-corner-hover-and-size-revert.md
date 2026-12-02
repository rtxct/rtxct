# Revert Body Size & Add Diagonal Corner-Bar Hover Animation

## Summary / What Was Done

1. Reverted `src/lib/components/body/item.svelte` and `src/routes/+page.svelte` back to their original balanced sizing:
   - `item.svelte`: `.body-item` padding `2.25rem 2.75rem` (`1.5rem` on mobile), corner bars `width: min(46%, 18rem); height: 3.25rem;`, `2px` border width.
   - `+page.svelte`: `.home-item-wrap` `max-width: 44rem`, `.slide-body` `min-height: 14rem`, `.slide-title` `1.15rem` (`margin-bottom: 1.25rem`), `.slide-text` `0.95rem` (`line-height: 1.75`).
2. Added a diagonal outward hover animation to the L-corner bars in `src/lib/components/body/item.svelte`:
   - Hovering over `.body-item` translates `::before` by `(-8px, -8px)` and `::after` by `(8px, 8px)` with `0.25s cubic-bezier(0.22, 1, 0.36, 1)`, with a `@media (prefers-reduced-motion: reduce)` guard.
3. Updated `AGENTS.md` Section 4.6 to document the diagonal corner-bar hover animation.

## Why

- The previous compact sizing felt better balanced in the layout, and nudging the top-left and bottom-right corner bars diagonally outward when hovering inside the framed box gives the container subtle depth and interactivity without disturbing the inner content.

## Technologies Used

- Svelte 5 & CSS Transforms (`translate`, `cubic-bezier(0.22, 1, 0.36, 1)`, `prefers-reduced-motion`)

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/body/item.svelte` | Modified | Restored original frame/bar dimensions and added diagonal outward hover transforms |
| `src/routes/+page.svelte` | Modified | Restored original container `max-width`, `min-height`, and typography sizes |
| `AGENTS.md` | Modified | Documented diagonal hover animation in Section 4.6 |
| `modifications/item-corner-hover-and-size-revert.md` | Created | Documentation log for this change |

## Code Details

In `src/lib/components/body/item.svelte`:

```css
.body-item:hover::before {
	transform: translate(-8px, -8px);
}

.body-item:hover::after {
	transform: translate(8px, 8px);
}
```

## Verification

- Read and verified `src/lib/components/body/item.svelte`, `src/routes/+page.svelte`, `AGENTS.md` (Section 4.6), and `modifications/item-corner-hover-and-size-revert.md` after editing.
- Shell verification (`yarn check && yarn lint`) was not run due to the sandbox server socket reset seen earlier in this session.
