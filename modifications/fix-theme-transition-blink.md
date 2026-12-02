# Fix 1-Frame Blink on Circular Theme Transition

## Summary / What Was Done

1. Moved the circular `clip-path` animation from `transition.ready.then(() => document.documentElement.animate(...))` in `src/lib/theme.svelte.ts` into synchronous CSS `@keyframes theme-circle-reveal` directly on `::view-transition-new(root)` in `src/app.html`, with `clip-path: circle(0px at var(--vt-x, 50%) var(--vt-y, 50%));` and `animation-fill-mode: both`.
2. Updated `theme.setMode(value, origin?)` in `src/lib/theme.svelte.ts` to set `--vt-x`, `--vt-y`, and `--vt-end-radius` on `document.documentElement` before `document.startViewTransition(...)` and clean them up in `transition.finished.finally(...)` and `catch`.

## Why

- Previously, `::view-transition-new(root)` rendered at `z-index: 2` with `animation: none` and no initial `clip-path` until `transition.ready` resolved asynchronously on the microtask/frame after mounting. That allowed the browser to paint the unclipped new-theme snapshot for 1 frame—producing a visible flash/blink right after clicking before jumping back to `0px` and expanding.
- Defining `clip-path: circle(0px ...)` and `@keyframes theme-circle-reveal ... both` directly in CSS ensures `::view-transition-new(root)` starts clipped at `0px` on its very first composited frame.

## Technologies Used

- CSS `@keyframes`, `clip-path: circle(...)`, `animation-fill-mode: both`
- View Transitions API (`::view-transition-new(root)`, `document.startViewTransition`)
- Svelte 5 (`tick()`)

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/app.html` | Modified | Added `@keyframes theme-circle-reveal` and initial `clip-path: circle(0px ...)` on `::view-transition-new(root)` |
| `src/lib/theme.svelte.ts` | Modified | Set `--vt-x`, `--vt-y`, `--vt-end-radius` before `startViewTransition` and removed async `transition.ready` animation |
| `modifications/fix-theme-transition-blink.md` | Created | Documentation log for fixing the 1-frame theme transition blink |

## Code Details

In `src/app.html`:

```css
@keyframes theme-circle-reveal {
  from {
    clip-path: circle(0px at var(--vt-x, 50%) var(--vt-y, 50%));
  }
  to {
    clip-path: circle(var(--vt-end-radius, 150vmax) at var(--vt-x, 50%) var(--vt-y, 50%));
  }
}

::view-transition-new(root) {
  z-index: 2;
  clip-path: circle(0px at var(--vt-x, 50%) var(--vt-y, 50%));
  animation: theme-circle-reveal 900ms cubic-bezier(0.4, 0, 0.2, 1) both;
}
```

## Verification

- Read and verified `src/app.html`, `src/lib/theme.svelte.ts`, and `modifications/fix-theme-transition-blink.md` after editing.
- Shell verification (`yarn check && yarn lint`) was not run due to the sandbox server socket reset seen earlier in this session.
