# Extract Reusable Header Theme & Language Selectors

## Summary / What Was Done

1. Created `src/lib/components/header/selectors.svelte` by extracting the theme and language dropdown selectors—including all reactive state, outside-click/`Escape` handling, SVG icon snippet, Bootstrap dropdown markup, and scoped theme styles—from `src/lib/components/header/navbar.svelte`.
2. Added optional `$props()` (`showTheme = true`, `showLocale = true`, `class = ''`) to `selectors.svelte` so both selectors can be reused together or individually anywhere in the app with custom wrapper positioning.
3. Simplified `src/lib/components/header/navbar.svelte` to render `<Selectors class="mx-auto" />` instead of inline selector state, handlers, markup, and CSS.
4. Updated `AGENTS.md` to document `selectors.svelte` and its props.

## Why

- **Reusability & separation of concerns**: Decouples theme and language switching UI from `navbar.svelte` so the selectors can be reused in other layouts or menus (e.g., mobile drawers, footers, or sub-headers) without duplicating logic or styles.

## Technologies Used

- Svelte 5 (`$props()`, `$state`, `$derived`, `{#snippet}`, `@render`, `<svelte:window>`)
- TypeScript 6 (`Props` interface, `LocaleCode`, `ThemeMode`)
- Bootstrap `^5.3.9` dropdown and utility classes styled via `--bs-dropdown-*` and `--color-*` CSS variables

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/header/selectors.svelte` | Created | Reusable theme & language dropdown selectors with `showTheme`, `showLocale`, and `class` props |
| `src/lib/components/header/navbar.svelte` | Modified | Replaced inline selectors, state, handlers, and styles with `<Selectors class="mx-auto" />` |
| `AGENTS.md` | Modified | Added `selectors.svelte` to directory structure and Section 4.5 documentation |
| `modifications/extract-header-selectors.md` | Created | Modification log for extracting `selectors.svelte` |

## Code Details

- **Component props in `src/lib/components/header/selectors.svelte`**:

```ts
interface Props {
	showTheme?: boolean;
	showLocale?: boolean;
	class?: string;
}

let { showTheme = true, showLocale = true, class: className = '' }: Props = $props();
```

- **Usage in `src/lib/components/header/navbar.svelte`**:

```svelte
<div class="right-section d-flex align-items-center w-100">
	<Selectors class="mx-auto" />

	<button type="button" class="internals border-0 bg-transparent">
		{i18n.t.navbar.internals}
	</button>
</div>
```

## Verification

- Verified `selectors.svelte`, `navbar.svelte`, `AGENTS.md`, and `modifications/extract-header-selectors.md` by reading all files after editing.
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
