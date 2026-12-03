# Modular Component Structure and Code Isolation Refactor

## Summary / What Was Done

Refactored the entire component and route codebase into per-component isolated directories (`<name>/<name>.svelte` paired with topic-split `styles/*.css` and `logic/*.ts`), extracted newly requested reusable components (`header/logo/`, `header/nav-links/`, `header/selectors/`, `utils/selector/`, `utils/arrow/`, `utils/input/`, and `body/project/`), removed the superseded flat files, and updated all routes (`+layout.svelte`, `+page.svelte`, `projects/`, `contact/`) to isolate page logic and CSS per visual section.

## Why

As features expanded across the header, home carousel, projects grid, and contact page, styles and TypeScript logic lived inline inside large `.svelte` files and duplicated card/arrow/input patterns. Splitting every unit into `<component>.svelte`, `styles/<topic>.css`, and `logic/<topic>.ts` (and promoting reusable arrows, logos, navigation links, selectors, inputs, and project cards into components) isolates responsibilities and eliminates duplication while preserving every animation, theme variable, and responsive breakpoint.

## Technologies Used

- **Svelte 5 Runes & Component Modules** — thin `.svelte` views holding `$state` / `$derived` / `$effect` wired to pure typed helpers and controllers in `logic/*.ts`.
- **Modular Topic CSS** — split `.css` modules with component-prefixed selectors (preventing style collisions) and standard global selectors (`* { cursor: none !important; }` instead of Svelte `:global()`).
- **SvelteKit Routes & Subpath Imports (`#lib/*`)** — isolated route modules and shared reusable components under `src/lib/components/`.

## Files Changed

| Area | Action | Notes |
| --- | --- | --- |
| `src/lib/components/utils/{arrow,selector,button,filter,input}/` | Created / Refactored | Added `arrow/` (directional rotating double chevron with cascade animation), `input/` (`kind: 'input' \| 'message'`), and modularized `selector/`, `button/`, `filter/` |
| `src/lib/components/body/{item,project}/` | Created / Refactored | Added `project/` shared wrapper around `<Item compact>` and split `item/` into `logic/item-intro.ts` + 3 CSS modules |
| `src/lib/components/{cursor,effect,footer}/` | Refactored | Split into `logic/*.ts`, `styles/*.css`, and `<name>.svelte` |
| `src/lib/components/header/{logo,nav-links,selectors,navbar}/` | Created / Refactored | Extracted `logo/`, `nav-links/`, `selectors/`, and modularized `navbar/` (keeping `Internals` inline as requested) |
| `src/routes/` (`+layout`, `+page`, `projects/`, `contact/`) | Refactored | Extracted `logic/*.ts` and `styles/*.css` per visual block; refactored `project-1..9/` onto `<Project>` and `contact/form/` onto `<Input>` |
| Superseded flat files (`cursor.svelte`, `effect.svelte`, `item.svelte`, `navbar.svelte`, `selector.svelte`, `filter.svelte`, `button.svelte`, `project-1..9.svelte`, `socials.svelte`, `form.svelte`) | Deleted | Replaced by isolated component directories |
| `AGENTS.md` | Modified | Updated Section 3 directory map and Sections 4.4–4.10 |
| `modifications/modular-component-and-code-isolation-refactor.md` | Created | Recorded this refactor |

## Code Details

- **External CSS Scoping Safety**: Because imported `.css` files are un-scoped, no `:global(...)` syntax appears in any `.css` file, and component/card classes use distinct prefixes (`.p1-*`–`.p9-*`, `.ui-arrow*`, `.ui-field*`, `.ui-btn*`, `.brand-logo*`).
- **Plain TypeScript Logic Modules**: Files under `logic/*.ts` avoid Svelte rune compiler macros; reactive bindings stay inside `.svelte` files while state helpers, DOM observers, math engines, and filters live in pure `.ts` modules.
- **Preserved User Customizations**: `dark.theme.json`, `light.theme.json`, and `pt_BR.locale.json`'s `"internals": "Operacional"` were left untouched.

## Verification

- Removed all superseded flat files with `rm -f` (verified exit code `0`).
- Ran `yarn run check && yarn prettier --check src/lib/components src/routes && yarn eslint .` (exit code `0`):
  - `svelte-check`: `0 errors and 0 warnings`.
  - `prettier --check src/lib/components src/routes`: all matched files use Prettier code style (`AGENTS.md`, `modifications/*.md`, `README.md`, `src/app.html`, and the user's untouched `dark.theme.json` / `light.theme.json` were not reformatted).
  - `eslint .`: passed with `0` errors and `0` warnings across the repository.
