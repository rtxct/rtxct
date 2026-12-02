# Reusable Circle Dropdown Selector Component & Styling Fix

## Summary / What Was Done

1. Created `src/lib/components/header/selector.svelte` as a generic (`generics="T extends string"`), reusable single-selector component combining one circular trigger button (`.selector-trigger`) and one vertical Bootstrap dropdown menu (`.dropdown-menu.selector-menu`) that automatically excludes the active `value`.
2. Fixed the broken button design and collapsed SVG trigger icon:
   - Gave `.selector-trigger` explicit self-contained circular styles (`width: 2.25rem; height: 2.25rem; min-width: 2.25rem; min-height: 2.25rem; border-radius: 50%; appearance: none; -webkit-appearance: none; flex-shrink: 0;`) and explicit theme background/border colors so browser/Bootstrap defaults no longer turn buttons into native ovals or collapse them.
   - Added explicit `width={size}` and `height={size}` HTML attributes directly on the theme `<svg>` icon (`17` on trigger, `15` in dropdown items) so it never collapses.
   - Applied explicit `background-color`, `border`, and `color` alongside `--bs-dropdown-*` variables on `.selector-menu` and `.selector-item`.
3. Updated `src/lib/components/header/navbar.svelte` to instantiate `<Selector>` twice—once for theme switching (with custom `trigger` and `option` snippets) and once for language switching (`EN` / `BR`)—while keeping `openMenu` coordinated so opening one closes the other.
4. Updated `AGENTS.md` to document `selector.svelte` and how `navbar.svelte` composes it.

## Why

- **Single reusable primitive**: Moving from a combined two-button wrapper (`selectors.svelte`) to a single generic circle + vertical dropdown component (`selector.svelte`) lets any part of the app instantiate any selector (theme, language, or future options) with consistent behavior and styling.
- **Fix broken button rendering**: Relying on Bootstrap utility classes and CSS-only SVG sizing caused the icon button to collapse into a tiny dot and the locale button to fall back to default browser oval styling. Self-contained trigger sizing and explicit SVG dimensions eliminate both issues.

## Technologies Used

- Svelte 5 (`<script lang="ts" module>`, `generics="T extends string"`, `$props()`, `$state`, `$derived`, `Snippet`, `{#snippet}`, `@render`)
- TypeScript 6 (`SelectorOption<T>`, `ThemeMode`, `LocaleCode`)
- Bootstrap `^5.3.9` dropdown classes (`.dropdown`, `.dropdown-menu`, `.dropdown-item`, `.show`) styled via `--bs-dropdown-*` and `--color-*` variables

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/header/selector.svelte` | Created | Reusable circular trigger + vertical dropdown selector component |
| `src/lib/components/header/navbar.svelte` | Modified | Composes two `<Selector>` instances (theme + locale) with coordinated `openMenu` state |
| `AGENTS.md` | Modified | Updated directory structure and Section 4.5 for `selector.svelte` |
| `modifications/reusable-circle-selector-component.md` | Created | Documentation log for this change |

*(Note: `src/lib/components/header/selectors.svelte` from the previous step is now unused and can be deleted when filesystem deletion / shell access is available.)*

## Code Details

- **Generic selector API in `src/lib/components/header/selector.svelte`**:

```ts
export interface SelectorOption<T extends string = string> {
	value: T;
	label: string;
}

interface Props {
	options: readonly SelectorOption<T>[];
	value: T;
	onSelect: (value: T) => void;
	open?: boolean;
	onToggle?: (nextOpen: boolean) => void;
	ariaLabel: string;
	title?: string;
	trigger?: Snippet<[SelectorOption<T>]>;
	option?: Snippet<[SelectorOption<T>]>;
}
```

- **Usage in `src/lib/components/header/navbar.svelte`**:

```svelte
<div class="d-flex align-items-center gap-2 mx-auto">
	<Selector
		options={themeOptions}
		value={theme.mode}
		onSelect={(mode) => (theme.mode = mode)}
		open={openMenu === 'theme'}
		onToggle={(next) => handleToggle('theme', next)}
		ariaLabel={i18n.t.navbar.aria.selectTheme}
		title={i18n.t.navbar.aria.theme}
	>
		{#snippet trigger(selected)}
			{@render themeIcon(selected.value, 17)}
		{/snippet}
		{#snippet option(item)}
			{@render themeIcon(item.value, 15)}
			<span>{item.label}</span>
		{/snippet}
	</Selector>

	<Selector
		options={localeOptions}
		value={i18n.lang}
		onSelect={(code) => (i18n.lang = code)}
		open={openMenu === 'locale'}
		onToggle={(next) => handleToggle('locale', next)}
		ariaLabel={i18n.t.navbar.aria.selectLocale}
		title={i18n.t.navbar.aria.language}
	/>
</div>
```

## Verification

- Read and verified `selector.svelte`, `navbar.svelte`, `AGENTS.md`, and `modifications/reusable-circle-selector-component.md` after editing.
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
