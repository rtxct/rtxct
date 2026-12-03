# Projects Page, Reusable Filter, and Isolated Project Cards

## Summary / What Was Done

Built the `/projects` route (`src/routes/projects/+page.svelte`) with a reusable search filter bar (`src/lib/components/utils/filter.svelte`), added a `compact` layout mode to the reusable corner-bordered container (`src/lib/components/body/item.svelte`), added bilingual translations (`en_US.locale.json`, `pt_BR.locale.json`), and created 9 isolated mock project card components (`src/routes/projects/project-1.svelte` through `project-9.svelte`) displayed in a responsive 3-column grid.

## Why

The Projects route was empty and needed the top filter bar and grid layout shown in the design wireframe, reusing `item.svelte` (complete with its intro animation and diagonal hover corner expansion) and keeping each project isolated in its own `.svelte` file for modular maintenance.

## Technologies Used

- **Svelte 5 Runes (`$state`, `$derived`, `$bindable`, `<entry.component />`)** — two-way filter binding, accent-insensitive normalized matching, and dynamic component rendering in runes mode.
- **CSS Grid & Responsive Breakpoints** — `repeat(3, minmax(0, 1fr))` on desktop, `2` columns on tablet (`<= 991.98px`), and `1` column (`<= 767.98px`) on mobile.
- **Theme CSS Custom Properties & Bilingual JSON Locales** — all colors and strings sourced strictly from `--color-*` variables and `i18n.t.projects`.

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/locales/en_US.locale.json` | Modified | Added `projects` filter/empty labels and 9 project entries (`project1`–`project9`) |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added Portuguese `projects` labels and 9 project entries while preserving `"internals": "Operacional"` |
| `src/lib/components/body/item.svelte` | Modified | Added optional `compact` prop and `.body-item.compact` full-height flex card framing (`padding: 0.9rem`, `--corner-offset: 8px`) |
| `src/lib/components/utils/filter.svelte` | Created | Reusable rounded search input component with bindable `value`, search icon, and conditional clear button |
| `src/routes/projects/project-{1..9}.svelte` | Created | 9 isolated mock project card components wrapping `<Item compact>` with varied SVG/swatch/text layouts |
| `src/routes/projects/+page.svelte` | Modified | Mounted `<Filter>` and imported `project-1`..`project-9` into a filterable responsive grid with localized empty state |
| `AGENTS.md` | Modified | Updated Section 3 and Section 4.6, and added Section 4.9 |
| `modifications/projects-page-and-filter.md` | Created | Recorded this modification |

## Code Details

- **Colocated Non-Route Components**: Named `project-1.svelte`..`project-9.svelte` without leading `+` so SvelteKit treats them as isolated module components imported directly by `+page.svelte`.
- **Filtering (`+page.svelte`)**: `normalizeText` strips diacritics (`.normalize('NFD').replace(/[\u0300-\u036f]/g, '')`) before matching across `title`, `category`, `description`, and `tags` in the active language.

## Verification

- Attempted `yarn check && yarn lint` via `run_command`; execution failed due to the sandbox daemon socket error (`connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`).
- Read back `filter.svelte`, `item.svelte`, `src/routes/projects/+page.svelte`, `project-1.svelte`, `project-2.svelte`, `project-3.svelte`, `en_US.locale.json`, `pt_BR.locale.json`, and `AGENTS.md` to confirm Prettier formatting (`useTabs: true`, `singleQuote: true`, `printWidth: 100`), strict TypeScript types, zero hardcoded colors/copy, and preservation of user theme and locale edits.
