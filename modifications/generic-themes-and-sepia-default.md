# Generic Theme Registry and Sepia Default

## Summary / What Was Done
Refactored the theme system (`src/lib/theme.svelte.ts`) to automatically discover and register any `*.theme.json` palette inside `src/lib/themes/`, integrated the new `sepia.theme.json` with localized theme names (`en_US` / `pt_BR`) and SVG icons (`sepia.svg` + `palette.svg` generic fallback), and set `'sepia'` as the default initial theme when starting the app.

## Why
Allow new themes to be added simply by placing a `*.theme.json` file in `src/lib/themes/` without modifying hardcoded imports or selector switch logic, while booting new sessions cleanly into Sepia mode.

## Technologies Used
- Vite eager glob imports (`import.meta.glob('./themes/*.theme.json', { eager: true })`)
- Svelte 5 `$state` runes & Web Animations API theme transitions
- TypeScript strict interfaces (`ThemeDefinition`, `ThemeColors`, `ThemeColorNode`)
- CSS alpha masking (`mask`) with theme-bound `#lib/assets/*.svg` icons

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/lib/assets/sepia.svg` | Created | Open-book icon (`24x24`) for Sepia mode |
| `src/lib/assets/palette.svg` | Created | Generic contrast circle icon (`24x24`) fallback for future themes |
| `src/lib/theme.svelte.ts` | Modified | Switched to `import.meta.glob` discovery, added `DEFAULT_THEME_MODE = 'sepia'`, `isThemeMode()`, and guarded setters/init |
| `src/lib/locales/en_US.locale.json` | Modified | Added `"sepia": "Sepia"` under `navbar.themes` |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added `"sepia": "Sépia"` under `navbar.themes` |
| `src/lib/components/header/selectors/logic/selector-options.ts` | Modified | Added `THEME_ICONS`, `getThemeIconUrl()`, and `formatFallbackThemeLabel()` fallback |
| `src/lib/components/header/selectors/selectors.svelte` | Modified | Switched theme icon rendering to `getThemeIconUrl(mode)` |
| `AGENTS.md` | Modified | Updated Section 3 and Section 4.2 to document generic theme loading and `sepia.theme.json` |
| `modifications/generic-themes-and-sepia-default.md` | Created | Recorded implementation details and verification output |

## Code Details
- `src/lib/theme.svelte.ts` loads `./themes/*.theme.json` eagerly, validates `definition.mode`, keeps `DEFAULT_THEME_MODE` (`'sepia'`) first in `theme.modes` followed by remaining themes in alphabetical order, and respects `isThemeMode(saved)` before falling back to `resolveDefaultMode()` in `theme.init()`.
- `selector-options.ts` maps known modes (`dark`, `light`, `sepia`) to `#lib/assets/` SVGs and falls back to `palette.svg` and capitalized mode strings for any newly added themes lacking custom icon/locale entries.

## Verification
Ran after final edits (exit code `0`):
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.11s`).
- `yarn prettier --check src/lib/theme.svelte.ts src/lib/locales src/lib/components/header/selectors`: `All matched files use Prettier code style!` (`Done in 0.38s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 5.34s`).
- `yarn build`: SSR (`✓ built in 480ms`, 270 modules) and client (`✓ built in 290ms`, 311 modules) production builds succeeded (`Done in 2.36s`).
