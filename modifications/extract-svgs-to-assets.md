# Extract Inline SVGs to Assets

## Summary / What Was Done
Extracted all static inline `<svg>` elements across components and project preview cards into standalone `.svg` files inside `src/lib/assets/`, rendering them through CSS alpha masks bound to theme CSS custom properties (`currentColor` / `var(--color-*)`). Updated `AGENTS.md` to match both commit `b419b91` (`src/lib/effects/`) and the expanded `src/lib/assets/` catalog.

## Why
Eliminate duplicated or inline SVG markup inside `.svelte` templates so every static icon and graphic lives cleanly in `src/lib/assets/` while remaining responsive to live dark/light theme changes without `{@html}`.

## Technologies Used
- Vite SVG asset imports (`#lib/assets/*.svg`)
- CSS `mask` / `-webkit-mask` with `currentColor` and `--color-*` theme variables
- Svelte 5 runes (`$derived`, `$props`) and CSS keyframe animations

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/lib/assets/search.svg` | Created | Search magnifier icon (`24x24`) |
| `src/lib/assets/close.svg` | Created | Clear/close (`X`) icon (`24x24`) |
| `src/lib/assets/moon.svg` | Created | Dark theme icon (`24x24`) |
| `src/lib/assets/sun.svg` | Created | Light theme icon (`24x24`) |
| `src/lib/assets/chevron.svg` | Created | Single chevron vector (`24x24`) stacked for double arrows |
| `src/lib/assets/project-1-axis.svg` | Created | Project 1 chart baseline axis mask (`180x68`) |
| `src/lib/assets/project-1-chart.svg` | Created | Project 1 chart polyline + nodes mask (`180x68`) |
| `src/lib/assets/project-4-dots-muted.svg` | Created | Project 4 outer particle dots mask (`180x68`) |
| `src/lib/assets/project-4-dots-accent.svg` | Created | Project 4 center accent dots mask (`180x68`) |
| `src/lib/assets/project-8-trail.svg` | Created | Project 8 dashed trail path mask (`180x68`) |
| `src/lib/assets/project-8-cursor.svg` | Created | Project 8 cursor polygon mask (`180x68`) |
| `src/lib/components/utils/filter/filter.svelte` | Modified | Replaced search/close inline `<svg>` with masked `<span>` elements |
| `src/lib/components/utils/filter/styles/filter-field.css` | Modified | Added CSS `mask` rendering on `.filter-icon` |
| `src/lib/components/utils/filter/styles/filter-clear.css` | Modified | Added `.filter-clear-icon` CSS `mask` styles |
| `src/lib/components/header/selectors/selectors.svelte` | Modified | Replaced moon/sun inline `<svg>` with `#lib/assets/` masked `<span>` |
| `src/lib/components/header/selectors/styles/selectors.css` | Modified | Added `.selector-theme-icon` CSS `mask` styles |
| `src/lib/components/utils/arrow/arrow.svelte` | Modified | Stacked two `chevron.svg` mask layers for animated double chevron |
| `src/lib/components/utils/arrow/styles/arrow-direction.css` | Modified | Positioned and masked `.ui-arrow-line` / `.ui-arrow-second` |
| `src/routes/projects/components/project-1/logic/project-1-data.ts` | Modified | Exported layered `#lib/assets/project-1-*.svg` descriptors |
| `src/routes/projects/components/project-1/project-1.svelte` | Modified | Rendered masked `.p1-layer` elements instead of inline `<svg>` |
| `src/routes/projects/components/project-1/styles/project-1-preview.css` | Modified | Styled `.p1-layer-axis` and `.p1-layer-accent` CSS masks |
| `src/routes/projects/components/project-4/logic/project-4-data.ts` | Modified | Exported layered `#lib/assets/project-4-dots-*.svg` descriptors |
| `src/routes/projects/components/project-4/project-4.svelte` | Modified | Rendered masked `.p4-layer` elements instead of inline `<svg>` |
| `src/routes/projects/components/project-4/styles/project-4-preview.css` | Modified | Styled `.p4-layer-muted` and `.p4-layer-accent` CSS masks |
| `src/routes/projects/components/project-8/logic/project-8-data.ts` | Modified | Exported layered `#lib/assets/project-8-*.svg` descriptors |
| `src/routes/projects/components/project-8/project-8.svelte` | Modified | Rendered masked `.p8-layer` elements instead of inline `<svg>` |
| `src/routes/projects/components/project-8/styles/project-8-preview.css` | Modified | Styled `.p8-layer-trail` and `.p8-layer-cursor` CSS masks |
| `AGENTS.md` | Modified | Documented new `.svg` assets, CSS mask rule, and `src/lib/effects/` tree |
| `modifications/extract-svgs-to-assets.md` | Created | Recorded extraction details and verification output |

## Code Details
- Every extracted `.svg` declares explicit `width` and `height` matching its `viewBox` so `mask: var(...) no-repeat center / contain` scales consistently across browsers.
- `Arrow` preserves its directional rotations (`ui-arrow-{down,up,left,right}`) and staggered opacity cascade (`arrow-cascade.css`) by shifting `.ui-arrow-second` downward (`translateY(29.1667%)`) over `.ui-arrow-first` inside a relative container.
- Multi-tone project previews (`project-1`, `project-4`, `project-8`) stack two `180x68` mask layers colored via `--color-border-strong`, `--color-text-muted`, and `--color-accent-primary`.
- Exception preserved: `src/lib/components/cursor/cursor.svelte` retains its dynamic `<svg class="cursor-canvas">` because it renders a real-time per-frame procedural cursor path (`pathD`) and linear gradient overlays.

## Verification
Ran after final code edits (`exit code 0`):
- `grep -rn "<svg" src/`: confirmed only `src/lib/assets/*.svg` and the procedural `src/lib/components/cursor/cursor.svelte` (`<svg class="cursor-canvas">`) contain `<svg`.
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 2.91s`).
- `yarn prettier --check src/lib/components src/routes`: `All matched files use Prettier code style!` (`Done in 1.04s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 4.39s`).
- `yarn build`: SSR (`✓ built in 531ms`, 267 modules) and client (`✓ built in 294ms`, 308 modules) production builds succeeded (`Done in 2.34s`).
