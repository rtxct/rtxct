# AGENTS.md and Modifications Log Setup

## Summary / What Was Done

1. Created `AGENTS.md` at the repository root documenting the full project structure, tech stack, `yarn` workflow, theme/i18n architecture, custom cursor & navbar behavior, and strict project business rules.
2. Created the `modifications/` directory and documented prior and current project changes as individual Markdown files:
   - `modifications/viewport-and-base-background.md`
   - `modifications/navbar-i18n-and-themed-cursor.md`
   - `modifications/agents-and-modifications-setup.md`

## Why

- Give future agents and contributors an authoritative single source of truth for project conventions (`yarn` only, zero hardcoded colors, component-scoped locale JSONs, `#lib/assets/` reuse, Svelte 5 / SvelteKit 3 lint rules).
- Establish an auditable, per-change documentation trail inside `modifications/{modification-name}.md` capturing what changed, why, technologies used, affected files, and code details.

## Technologies Used

- Markdown documentation (`AGENTS.md`, `modifications/*.md`)
- Documented stack: SvelteKit 3, Svelte 5 runes, Vite 8, TypeScript 6, ESLint, Prettier, Yarn

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `AGENTS.md` | Created | Full codebase architecture, tech stack, and business rules |
| `modifications/viewport-and-base-background.md` | Created | Backfilled log for viewport height & global base background change |
| `modifications/navbar-i18n-and-themed-cursor.md` | Created | Backfilled log for navbar, `+layout.svelte`, locales, and themed cursor |
| `modifications/agents-and-modifications-setup.md` | Created | Log for creating `AGENTS.md` and `modifications/` |

## Code Details

- `AGENTS.md` codifies the mandatory modification-log convention: every future change must create a new kebab-case file `modifications/{modification-name}.md` containing `Summary / What Was Done`, `Why`, `Technologies Used`, `Files Changed`, `Code Details`, and `Verification`.

## Verification

- Verified `AGENTS.md` and all three `modifications/*.md` files by reading them after creation and cross-checking all file paths, symbols, CSS variables, and package versions against `package.json`, `vite.config.ts`, `prettier.config.js`, `eslint.config.js`, `src/app.html`, `src/lib/theme.svelte.ts`, `src/lib/i18n.svelte.ts`, `src/lib/themes/*.theme.json`, `src/lib/locales/*.locale.json`, `src/lib/components/cursor.svelte`, `src/lib/components/header/navbar.svelte`, and `src/routes/+layout.svelte`.
- Attempted `yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
