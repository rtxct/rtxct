# Route Components Folder Organization

## Summary / What Was Done
Reorganized isolated sub-component folders inside `src/routes/projects/` and `src/routes/contact/` into dedicated `components/` subdirectories alongside each endpoint's `logic/` and `styles/` directories, updated consumer import paths, and updated `AGENTS.md`.

## Why
Keep route endpoints cleanly organized so isolated page-specific components sit in `components/` rather than cluttering route root directories beside `+page.svelte`, `logic/`, and `styles/`.

## Technologies Used
- SvelteKit file-based routing (`src/routes/`)
- TypeScript subpath & relative imports (`projects-registry.ts`, `contact/+page.svelte`)

## Files Changed
| Path | Action | Purpose |
| --- | --- | --- |
| `src/routes/projects/components/project-{1..9}/` | Moved (from `src/routes/projects/project-{1..9}/`) | Grouped isolated project card modules under `projects/components/` |
| `src/routes/contact/components/form/` | Moved (from `src/routes/contact/form/`) | Grouped isolated contact form module under `contact/components/` |
| `src/routes/contact/components/socials/` | Moved (from `src/routes/contact/socials/`) | Grouped isolated contact socials module under `contact/components/` |
| `src/routes/projects/logic/projects-registry.ts` | Modified | Updated `Project1`–`Project9` imports to `../components/project-N/project-N.svelte` |
| `src/routes/contact/+page.svelte` | Modified | Updated `Form` and `Socials` imports to `./components/form/form.svelte` and `./components/socials/socials.svelte` |
| `AGENTS.md` | Modified | Updated Section 3 directory tree and Sections 4.9–4.10 paths |
| `modifications/routes-components-folders.md` | Created | Recorded directory refactor and verification output |

## Code Details
- Every moved sub-component (`project-1`..`project-9`, `form`, `socials`) retains its self-contained `*.svelte`, `logic/*.ts`, and `styles/*.css` structure.
- `src/routes/` (home `/`) has no route-local component subdirectories, so only `projects/` and `contact/` received `components/` folders.

## Verification
Ran after final directory moves and import edits (exit code `0`):
- `find src/routes -maxdepth 5 -type f | sort`: confirmed `project-1`..`project-9` live under `src/routes/projects/components/` and `form`/`socials` live under `src/routes/contact/components/`, with no stale root route component folders remaining.
- `yarn run check`: `svelte-check found 0 errors and 0 warnings` (`Done in 3.08s`).
- `yarn prettier --check src/routes`: `All matched files use Prettier code style!` (`Done in 0.56s`).
- `yarn eslint .`: passed with `0` errors and `0` warnings (`Done in 4.21s`).
- `yarn build`: SSR (`✓ built in 418ms`, 256 modules) and client (`✓ built in 371ms`, 297 modules) production build succeeded (`Done in 2.33s`).
