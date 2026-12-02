# Viewport Height & Global Base Background

## Summary / What Was Done

1. Updated `src/app.html` so the `html` element spans at least the full viewport height (`min-height: 100dvh;`).
2. Applied `background-color: var(--color-background-base);` to `html, body` in `src/app.html` so every route inherits the active theme's base background color.

## Why

- **Double cursor bug fix**: Pages with little or no content (such as `<h1>test</h1>` on `/` or empty `/projects` and `/contact` routes) caused `<html>` and `<body>` to collapse to the content's height. Because CSS `cursor: none !important` on `*` in `src/lib/components/cursor.svelte` only applies inside DOM element boxes—and `.cursor-canvas` has `pointer-events: none`—the browser rendered the native OS cursor everywhere below `<html>` while `window` `mousemove` events still drew the custom SVG cursor on top. Setting `html { min-height: 100dvh; }` ensures `<html>` covers the entire viewport.
- **Consistent global theme background**: Using `var(--color-background-base)` on `html, body` guarantees all pages share the active dark/light theme's `colors.background.base` value (`#0A0C0A` in dark, `#F7F9F7` in light).

## Technologies Used

- SvelteKit 3 HTML shell (`src/app.html`)
- CSS Dynamic Viewport Units (`100dvh`)
- CSS Custom Properties driven by `src/lib/theme.svelte.ts`

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/app.html` | Modified | Added `html { min-height: 100dvh; }` and `background-color: var(--color-background-base);` on `html, body` |

## Code Details

In `src/app.html`:

```css
html {
  min-height: 100dvh;
}

html,
body {
  font-family: var(--font-primary);
  background-color: var(--color-background-base);
}
```

## Verification

- Verified changes by inspecting `src/app.html` directly after each edit.
- Shell verification could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
