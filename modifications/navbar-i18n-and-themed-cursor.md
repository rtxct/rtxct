# Navbar Component, Localization Setup, and Theme-Driven Cursor

## Summary / What Was Done

1. Created `src/lib/components/header/navbar.svelte` implementing the header wireframe layout:
   - Far-left home link rendering `src/lib/assets/logo.svg` via CSS alpha `mask` and `currentColor` with no border, padding, or background box.
   - Centered navigation links (`Home`, `Projects`, `Contact`) resolved with SvelteKit's `resolve()` and highlighted using `page.url.pathname`.
   - Right-side utility group with a circular theme toggle button (`theme.toggle()`), a circular locale selector button placeholder (no switching logic yet), and a far-right `Internals` button.
2. Mounted `<Navbar />` globally in `src/routes/+layout.svelte` right after `<Cursor />`.
3. Populated `src/lib/locales/en_US.locale.json` and `src/lib/locales/pt_BR.locale.json` with component-scoped `{ "navbar": { ... } }` keys and wired all visible text and `aria-label` / `title` strings in `navbar.svelte` to `i18n.t.navbar`.
4. Migrated `src/lib/components/cursor.svelte` away from all hardcoded hex/rgba colors to theme CSS variables while preserving the subtle corner accent glow on interactive element hover.

## Why

- **Global navigation**: Provide consistent navigation, branding, and theme/locale controls across every route via `+layout.svelte`.
- **Single-source asset reuse**: Importing `#lib/assets/logo.svg` directly and applying it as a CSS mask with `background-color: currentColor` avoids duplicating SVG markup, avoids `{@html}` (banned by `svelte/no-at-html-tags`), and lets the stroke adapt dynamically to `--color-text-primary` and `--color-accent-primary`.
- **Strict theme & locale rules**: Every color across components (including the custom SVG cursor) must come from the theme JSON CSS variables, and all UI copy must come from the locale JSON dictionaries.
- **Subtle cursor hover highlight**: Keeping `#bibata-ice-hover` at `--color-text-primary` from `0%` to `45%` and blending toward `--color-accent-primary` at `100%` preserves the original delicate corner-light effect instead of flooding the whole pointer with accent color.

## Technologies Used

- Svelte 5 (`$state`, event attributes, `style:--*` custom property directive)
- SvelteKit 3 (`$app/paths` `resolve()`, `$app/state` `page`)
- CSS Grid (`1fr auto 1fr`), CSS Masking (`mask` / `-webkit-mask`), and `color-mix()`
- Custom theme & i18n modules (`#lib/theme.svelte.ts`, `#lib/i18n.svelte.ts`)

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/header/navbar.svelte` | Created | Global navbar component using `logo.svg`, `i18n`, `theme`, `resolve()`, and theme CSS vars |
| `src/routes/+layout.svelte` | Modified | Imported and rendered `<Navbar />` globally |
| `src/lib/locales/en_US.locale.json` | Modified | Populated `navbar` English strings and ARIA labels |
| `src/lib/locales/pt_BR.locale.json` | Modified | Populated `navbar` Portuguese (BR) strings and ARIA labels |
| `src/lib/components/cursor.svelte` | Modified | Replaced hardcoded colors with `--color-*` theme variables and subtle hover corner gradient |

## Code Details

- **Logo rendering in `src/lib/components/header/navbar.svelte`**:

```svelte
<a href={resolve('/')} class="logo" aria-label={i18n.t.navbar.home}>
	<span class="logo-mark" style:--logo-url={`url("${logo}")`} aria-hidden="true"></span>
</a>
```

```css
.logo-mark {
	display: block;
	height: 2rem;
	aspect-ratio: 385 / 130;
	background-color: currentColor;
	-webkit-mask: var(--logo-url) no-repeat center / contain;
	mask: var(--logo-url) no-repeat center / contain;
}
```

- **Locale dictionary structure (`en_US.locale.json` / `pt_BR.locale.json`)**:

```json
{
	"navbar": {
		"home": "Home",
		"projects": "Projects",
		"contact": "Contact",
		"internals": "Internals",
		"aria": {
			"mainNavigation": "Main navigation",
			"switchToLight": "Switch to light theme",
			"switchToDark": "Switch to dark theme",
			"lightTheme": "Light theme",
			"darkTheme": "Dark theme",
			"selectLocale": "Select language",
			"language": "Language"
		}
	}
}
```

- **Themed cursor gradients in `src/lib/components/cursor.svelte`**:

```css
.fill-start {
    stop-color: var(--color-text-primary);
}

.fill-end {
    stop-color: color-mix(in srgb, var(--color-text-primary) 82%, var(--color-text-secondary));
}

.hover-fill-start {
    stop-color: var(--color-text-primary);
}

.hover-fill-end {
    stop-color: color-mix(in srgb, var(--color-text-primary) 40%, var(--color-accent-primary));
}
```

## Verification

- Verified all created/modified files by reading their final contents on disk (`navbar.svelte`, `+layout.svelte`, `en_US.locale.json`, `pt_BR.locale.json`, `cursor.svelte`).
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
