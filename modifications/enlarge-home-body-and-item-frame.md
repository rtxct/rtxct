# Enlarge Home Body, Typography, and Item Corner Bars

## Summary / What Was Done

1. Scaled up `src/lib/components/body/item.svelte`:
   - Increased `.body-item` padding to `3rem 3.75rem` (`1.75rem 1.75rem` on `max-width: 768px`).
   - Enlarged the top-left (`::before`) and bottom-right (`::after`) L-corner bars to `width: min(48%, 26rem); height: 4.5rem;` with `3px` stroke thickness.
2. Scaled up `src/routes/+page.svelte`:
   - Expanded `.home-item-wrap` `max-width` from `44rem` to `60rem` and `.slide-body` `min-height` from `14rem` to `19rem`.
   - Enlarged `.slide-title` (`clamp(1.35rem, 2vw, 1.75rem)`, `margin-bottom: 1.75rem`) and `.slide-text` (`clamp(1.05rem, 1.35vw, 1.3rem)`, `line-height: 1.85`).
   - Kept side navigation arrows (`.arrow-btn` / `28×28` SVG) and bottom pagination dots (`.dot` `0.7rem × 0.7rem`) unchanged.

## Why

- Give the main intro frame and text stronger presence and readability on desktop viewports while keeping the pagination dots and navigation arrows compact and proportional.

## Technologies Used

- Svelte 5 & CSS (`clamp()`, pseudo-element borders)

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/body/item.svelte` | Modified | Increased padding, corner bar length/height, and `3px` border thickness |
| `src/routes/+page.svelte` | Modified | Increased container `max-width`, `min-height`, and responsive `clamp()` font sizes without changing arrows or dots |
| `modifications/enlarge-home-body-and-item-frame.md` | Created | Documentation log for this change |

## Code Details

- **Corner bars in `src/lib/components/body/item.svelte`**:

```css
.body-item {
	position: relative;
	width: 100%;
	padding: 3rem 3.75rem;
}

.body-item::before,
.body-item::after {
	width: min(48%, 26rem);
	height: 4.5rem;
	border-width: 0;
}
```

- **Body & typography sizing in `src/routes/+page.svelte`**:

```css
.home-item-wrap {
	flex: 1;
	max-width: 60rem;
	width: 100%;
}

.slide-body {
	min-height: 19rem;
}

.slide-title {
	font-size: clamp(1.35rem, 2vw, 1.75rem);
	margin-bottom: 1.75rem;
}

.slide-text {
	font-size: clamp(1.05rem, 1.35vw, 1.3rem);
	line-height: 1.85;
}
```

## Verification

- Read and verified `src/lib/components/body/item.svelte`, `src/routes/+page.svelte`, and `modifications/enlarge-home-body-and-item-frame.md` after editing.
- Shell verification (`yarn check && yarn lint`) was not run due to the sandbox server socket reset seen earlier in this session.
