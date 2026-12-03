# Project Option Detail Page (Project 1)

## Summary / What Was Done
Built a reusable `<ProjectDetail>` layout under `src/routes/projects/option/__components/project-detail/` and wired the first project detail route at `/projects/option/project-1` (`src/routes/projects/option/project-1/+page.svelte`), linked from the `project-1` card. Extended `<Selector>` with `showAllOptions`, optional `value`, and `align="end"` support, and created `#lib/assets/{github,share,follow}.svg` assets.

## Why
Provide dedicated manually authored per-project pages under `src/routes/projects/option/` matching the centered-title wireframe (animated back arrow, top paragraph, empty `<Item>` media placeholder, bottom paragraph, and right-aligned GitHub circle action menu) without using external API calls or duplicating pages for mock projects 2–9 yet.

## Technologies Used
- SvelteKit file-based routing (`src/routes/projects/option/project-1/+page.svelte`, `resolve(...)` from `$app/paths`)
- Svelte 5 runes (`$state`, `$derived`, `$props`) and Web Share / Clipboard APIs
- CSS Grid, aspect-ratio frame, CSS `mask` SVG rendering (`#lib/assets/*.svg`)
- Bilingual localization (`en_US.locale.json`, `pt_BR.locale.json`)

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/lib/assets/github.svg` | Created | GitHub emblem icon (`24x24`) for selector trigger |
| `src/lib/assets/share.svg` | Created | Share action icon (`24x24`) |
| `src/lib/assets/follow.svg` | Created | External repository follow icon (`24x24`) |
| `src/lib/components/utils/selector/__logic/selector-types.ts` | Modified | Added `SelectorMenuAlign` type |
| `src/lib/components/utils/selector/selector.svelte` | Modified | Added optional `value`, `showAllOptions`, and `align` props |
| `src/lib/components/utils/selector/__styles/selector-menu.css` | Modified | Added `.selector-menu-end` right-aligned dropdown positioning |
| `src/lib/locales/en_US.locale.json` | Modified | Added `projects.detail` strings and `project1` `overview`/`details` copy |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added `projects.detail` strings and `project1` `overview`/`details` copy |
| `src/routes/projects/option/__components/project-detail/project-detail.svelte` | Created | Reusable project detail view component |
| `src/routes/projects/option/__components/project-detail/__logic/project-actions.ts` | Created | Share/Follow option builder, icon lookup, and action execution |
| `src/routes/projects/option/__components/project-detail/__styles/project-detail-layout.css` | Created | Header grid, back arrow, title, and responsive layout rules |
| `src/routes/projects/option/__components/project-detail/__styles/project-detail-actions.css` | Created | Masked GitHub and action icon sizing |
| `src/routes/projects/option/__components/project-detail/__styles/project-detail-content.css` | Created | Upper/lower text blocks and 16:9 empty `<Item>` media box |
| `src/routes/projects/option/project-1/__logic/project-1-option.ts` | Created | Manual GitHub URL constant for Project 1 |
| `src/routes/projects/option/project-1/+page.svelte` | Created | First project route composing `<ProjectDetail>` |
| `src/routes/projects/__components/project-1/project-1.svelte` | Modified | Wrapped Project 1 card in link to `/projects/option/project-1` |
| `modifications/rename-route-components-dirs.md` | Modified | Recorded final verification results |
| `AGENTS.md` | Modified | Documented new SVG assets, `<ProjectDetail>`, and `/projects/option/project-1` |
| `modifications/project-option-detail-page.md` | Created | Recorded implementation details and verification output |

## Code Details
- `<ProjectDetail>` renders a 3-column header (`1fr auto 1fr`) aligning `<Arrow direction="left" />` (linking back via `resolve('/projects')`), centered `<h1>`, and the right-aligned GitHub circle `<Selector align="end" showAllOptions>` menu (`share` copies URL / invokes `navigator.share`, `follow` opens the GitHub URL in a new tab).
- The middle `<Item>` wraps an empty `.project-detail-media` 16:9 container (plus optional `media?: Snippet` slot) with no video player yet.
- Only Project 1 (`/projects/option/project-1`) is populated; `project-2` through `project-9` remain unchanged mocks.

## Verification
Ran after final edits (`exit code 0`):
- `grep -rn "<svg" src/`: confirmed only `src/lib/assets/*.svg` (including `github.svg`, `share.svg`, `follow.svg`) and `src/lib/components/cursor/cursor.svelte` contain `<svg>`.
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.56s`).
- `yarn prettier --check src/lib/components/utils/selector src/lib/locales src/routes/projects`: `All matched files use Prettier code style!` (`Done in 0.67s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 5.50s`).
- `yarn build`: SSR (`✓ built in 590ms`, 280 modules) and client (`✓ built in 377ms`, 322 modules) production builds succeeded (`Done in 2.68s`).
