# Rename Route components Directories to __components

## Summary / What Was Done
Renamed the route-local `components/` folders inside `src/routes/` (`src/routes/projects/components/` and `src/routes/contact/components/`) to `__components/` to match the `__logic/` and `__styles/` naming convention, while leaving `src/lib/components/` unchanged.

## Why
Align all internal endpoint subdirectories under `src/routes/` (`__components/`, `__logic/`, `__styles/`) with the double-underscore convention so route folders stay visually distinct from sub-pages.

## Technologies Used
- SvelteKit file-based routing (`src/routes/`)
- TypeScript relative ES module imports
- `svelte-check`, Prettier, ESLint, and Vite production build

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/routes/projects/__components/` | Renamed (from `src/routes/projects/components/`) | Grouped project card sub-components under `__components/` |
| `src/routes/contact/__components/` | Renamed (from `src/routes/contact/components/`) | Grouped contact `form/` and `socials/` sub-components under `__components/` |
| `src/routes/projects/__logic/projects-registry.ts` | Modified | Updated `Project1`–`Project9` imports to `../__components/project-N/project-N.svelte` |
| `src/routes/contact/+page.svelte` | Modified | Updated `Form` and `Socials` imports to `./__components/form/form.svelte` and `./__components/socials/socials.svelte` |
| `AGENTS.md` | Modified | Updated Section 3 and Sections 4.9–4.10 to reference `__components/` |
| `modifications/rename-route-components-dirs.md` | Created | Recorded rename details and verification results |

## Code Details
- Both `src/routes/projects/__components/` (`project-1`..`project-9`) and `src/routes/contact/__components/` (`form`, `socials`) retain their internal `__logic/` and `__styles/` subdirectories untouched.
- Confirmed `find src/routes -type d -name components` returns zero directories while `src/lib/components/` remains unchanged.

## Verification
Ran after final renames and edits (`exit code 0`):
- `find src/routes -type d \( -name components -o -name __components \) | sort`: confirmed only `src/routes/contact/__components` and `src/routes/projects/__components` (zero `components` folders in `src/routes/`).
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 2.92s`).
- `yarn prettier --check src/routes`: `All matched files use Prettier code style!` (`Done in 0.58s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 4.86s`).
- `yarn build`: SSR (`✓ built in 424ms`, 270 modules) and client (`✓ built in 305ms`, 311 modules) production builds succeeded (`Done in 2.29s`).
