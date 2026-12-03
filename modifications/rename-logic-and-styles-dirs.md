# Rename logic and styles Directories to __logic and __styles

## Summary / What Was Done
Renamed every `logic/` folder to `__logic/` and every `styles/` folder to `__styles/` across `src/` (53 directories total: 27 `__logic/` and 26 `__styles/`), updated all relative and `#lib/*` module imports across 36 `.svelte` and `.ts` files, and updated `AGENTS.md`.

## Why
Visually separate internal component/route logic and stylesheet directories (`__logic/`, `__styles/`) from UI sub-component directories (`components/`, component folders) across the repository.

## Technologies Used
- Node.js `fs` recursive directory renaming and AST-safe quoted specifier updates
- SvelteKit `#lib/*` subpath imports & relative ES module imports
- TypeScript, Svelte 5, ESLint, and Prettier verification

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/**/__logic/` (27 directories) | Renamed (from `logic/`) | Prefixed all component, effect, and route logic directories |
| `src/**/__styles/` (26 directories) | Renamed (from `styles/`) | Prefixed all component, effect, and route style directories |
| 36 `.svelte` & `.ts` files under `src/` | Modified | Updated `./logic/`, `../**/logic/`, `#lib/**/logic/`, and `./styles/` imports to `__logic` / `__styles` |
| `AGENTS.md` | Modified | Updated Section 3 directory tree and Sections 4.1–4.10 references |
| `modifications/rename-logic-and-styles-dirs.md` | Created | Recorded directory rename and verification output |

## Code Details
- Every internal TS logic folder (`__logic/`) and CSS folder (`__styles/`) under `src/lib/components/`, `src/lib/effects/grid/`, and `src/routes/` was renamed consistently.
- Confirmed zero remaining unprefixed `logic/` or `styles/` references via `grep -rn "[^_]logic/\|[^_]styles/" src/`.

## Verification
Ran after final renames and import updates (`exit code 0`):
- `find src -type d \( -name logic -o -name styles -o -name __logic -o -name __styles \) | sort`: confirmed 53 directories (`27` `__logic` and `26` `__styles`) and zero remaining `logic/` or `styles/` directories.
- `grep -rn "[^_]logic/\|[^_]styles/" src/`: returned zero matches (`exit 1`).
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.44s`).
- `yarn prettier --check src/lib/components src/lib/effects src/routes`: `All matched files use Prettier code style!` (`Done in 1.06s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 5.19s`).
- `yarn build`: SSR (`✓ built in 623ms`, 270 modules) and client (`✓ built in 401ms`, 311 modules) production builds succeeded (`Done in 3.00s`).
