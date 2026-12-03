# Center GitHub Selector Dropdown Menu

## Summary / What Was Done
Removed `align="end"` from the GitHub action `<Selector>` inside `src/routes/projects/option/__components/project-detail/project-detail.svelte` so the menu defaults to `align="center"`.

## Why
`align="end"` applied `.selector-menu-end` (`left: auto; right: 0; transform: none;`), which anchored the dropdown's right edge to the circle button and made it expand to the bottom-left instead of bottom-center. Now that the GitHub button sits right next to the centered title rather than at the far right edge, bottom-center (`left: 50%; transform: translateX(-50%)`) aligns cleanly just like the theme and language selectors.

## Technologies Used
- Svelte 5 component props (`Selector`)
- CSS dropdown positioning (`selector-menu.css`)

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/routes/projects/option/__components/project-detail/project-detail.svelte` | Modified | Removed `align="end"` prop on `<Selector>` |
| `modifications/center-github-selector-menu.md` | Created | Recorded fix and verification results |

## Code Details
- Default `.selector-menu` positioning uses `left: 50%; transform: translateX(-50%);` centered beneath the trigger button.

## Verification
Ran after final edit (`exit code 0`):
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.47s`).
- `yarn prettier --check src/routes/projects/option/__components/project-detail/project-detail.svelte`: `All matched files use Prettier code style!` (`Done in 0.32s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 5.05s`).
- `yarn build`: SSR (`✓ built in 512ms`, 280 modules) and client (`✓ built in 318ms`, 322 modules) production builds succeeded (`Done in 2.40s`).
