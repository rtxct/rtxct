# Bootstrap Integration and Vertical Theme & Language Dropdown Selectors

## Summary / What Was Done

1. Integrated **Bootstrap 5.3.9** CSS (`bootstrap/dist/css/bootstrap.min.css`) in `src/routes/+layout.svelte` and mapped Bootstrap's global `:root` CSS variables (`--bs-font-*`, `--bs-body-*`, `--bs-border-color`, `--bs-link-*`) in `src/app.html` to `--font-primary` and our `--color-*` theme variables.
2. Added top-level `"abbreviation"` (`"EN"` / `"BR"`) and `navbar.themes` (`dark` / `light`) entries to `src/lib/locales/en_US.locale.json` and `src/lib/locales/pt_BR.locale.json`.
3. Extended `src/lib/i18n.svelte.ts` with `LocaleCode`, `localStorage` + `<html lang>` persistence in `i18n.lang`, `i18n.locales` metadata (`{ code, abbreviation }[]`), and `i18n.init()` (called in `+layout.svelte` `onMount`).
4. Extended `src/lib/theme.svelte.ts` with exported `ThemeMode` and `theme.modes`.
5. Refactored `src/lib/components/header/navbar.svelte` to:
   - Use Bootstrap layout utilities and `.dropdown` / `.dropdown-menu` / `.dropdown-item` / `.show` primitives (while using `.site-header` and `.site-nav-link` to avoid Bootstrap `.navbar` / `.nav-link` collisions).
   - Replace the single theme toggle and locale placeholder with vertical dropdown selectors for both **theme** and **language**.
   - Exclude the currently selected theme/language from its dropdown list.
   - Display `i18n.t.abbreviation` (`EN` / `BR`) on the language trigger and unselected abbreviations in the dropdown, switching `i18n.lang` on selection.
   - Close open dropdowns on outside click or `Escape`.
6. Updated `AGENTS.md` to reflect Bootstrap, the `--bs-*` variable mapping, `i18n` / `theme` APIs, and the dropdown selector behavior.

## Why

- **Leverage Bootstrap cleanly without losing theme fidelity**: Importing only `bootstrap.min.css` and overriding `--bs-*` and `--bs-dropdown-*` variables with `--color-*` keeps Bootstrap's layout/dropdown structure while guaranteeing zero hardcoded Bootstrap colors leak into dark or light themes and avoiding Bootstrap JS / SSR issues.
- **Vertical selector UX without redundant active option**: Showing the active state on the circular trigger button and rendering only the remaining options in a vertical menu keeps the selector compact and matches the requested behavior.
- **Full localization switching**: Adding `"abbreviation"` to each locale JSON allows any future language (e.g., `ES`) to be registered cleanly in one place and rendered consistently.

## Technologies Used

- Bootstrap `^5.3.9` (CSS utilities, dropdown classes, `--bs-dropdown-*` CSS custom properties)
- Svelte 5 (`$state`, `$derived`, `{#snippet}`, `@render`, `<svelte:window>`)
- TypeScript 6 (`LocaleCode`, `ThemeMode`)
- LocalStorage & Document APIs (`localStorage`, `document.documentElement.lang`)

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/locales/en_US.locale.json` | Modified | Added `"abbreviation": "EN"`, `navbar.themes`, and theme selector ARIA strings |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added `"abbreviation": "BR"`, `navbar.themes`, and theme selector ARIA strings |
| `src/lib/i18n.svelte.ts` | Modified | Added `LocaleCode`, `locales`, `init()`, and `localStorage` / `html[lang]` sync |
| `src/lib/theme.svelte.ts` | Modified | Exported `ThemeMode` and added `theme.modes` |
| `src/routes/+layout.svelte` | Modified | Imported `bootstrap.min.css` and called `i18n.init()` on mount |
| `src/app.html` | Modified | Mapped `--bs-*` root variables to `--font-primary` and `--color-*` vars |
| `src/lib/components/header/navbar.svelte` | Modified | Replaced toggle/placeholder with Bootstrap-styled vertical theme & locale dropdowns |
| `AGENTS.md` | Modified | Documented Bootstrap integration, `--bs-*` mapping, and updated i18n/theme/navbar details |
| `modifications/bootstrap-and-selector-dropdowns.md` | Created | Documentation log for this change |

## Code Details

- **Filtered dropdown lists in `src/lib/components/header/navbar.svelte`**:

```ts
const otherThemes = $derived(theme.modes.filter((mode) => mode !== theme.mode));
const otherLocales = $derived(i18n.locales.filter((locale) => locale.code !== i18n.lang));
```

- **Bootstrap dropdown theme mapping in `src/lib/components/header/navbar.svelte`**:

```css
.selector-menu {
	--bs-dropdown-min-width: max-content;
	--bs-dropdown-padding-x: 0.25rem;
	--bs-dropdown-padding-y: 0.25rem;
	--bs-dropdown-bg: var(--color-background-surface);
	--bs-dropdown-color: var(--color-text-secondary);
	--bs-dropdown-border-color: var(--color-border-subtle);
	--bs-dropdown-border-radius: 0.75rem;
	--bs-dropdown-link-color: var(--color-text-secondary);
	--bs-dropdown-link-hover-color: var(--color-accent-primary);
	--bs-dropdown-link-hover-bg: var(--color-accent-tint);
	--bs-dropdown-link-active-color: var(--color-accent-primary);
	--bs-dropdown-link-active-bg: var(--color-accent-tint);
	--bs-dropdown-box-shadow: 0 0.5rem 1rem
		color-mix(in srgb, var(--color-background-recessed) 35%, transparent);
	top: calc(100% + 0.5rem);
	left: 50%;
	transform: translateX(-50%);
	box-shadow: var(--bs-dropdown-box-shadow);
}

.selector-menu.show {
	display: flex;
	flex-direction: column;
	gap: 0.15rem;
}
```

## Verification

- Read and verified all modified/created files (`en_US.locale.json`, `pt_BR.locale.json`, `i18n.svelte.ts`, `theme.svelte.ts`, `+layout.svelte`, `app.html`, `navbar.svelte`, `AGENTS.md`, and `modifications/bootstrap-and-selector-dropdowns.md`).
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
