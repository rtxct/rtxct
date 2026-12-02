# Reusable Body Item Frame & Home Text Carousel

## Summary / What Was Done

1. Created `src/lib/components/body/item.svelte` as a reusable corner-bordered container component with L-shaped outer borders on the top-left (`::before`) and bottom-right (`::after`) in `--color-text-primary`, wrapping an inner `.body-item-content` `<div>` that renders any Svelte 5 `children` snippet (text, images, or mixed layouts) and supports optional `class` and `contentClass` props.
2. Added localized `"home"` sections (`aria` labels and 4 slides: `intro`, `craft`, `stack`, `explore`) to both `src/lib/locales/en_US.locale.json` and `src/lib/locales/pt_BR.locale.json`.
3. Implemented `src/routes/+page.svelte` matching the wireframe:
   - Centered `<Item>` displaying the active slide's title and paragraph body with directional `fly` in-transitions (`240ms`, `0ms` when `prefers-reduced-motion: reduce`).
   - Left and right chevron navigation buttons (`.arrow-btn`) plus `ArrowLeft` / `ArrowRight` keyboard navigation.
   - Four clickable circular pagination dots (`.dots`) at the bottom indicating and selecting the active slide, styled with `--color-text-secondary` and `--color-accent-primary`.
   - Hover scale-up and `:active` scale-down micro-interactions consistent with the navbar.
4. Updated `AGENTS.md` (directory structure and Section 4.6) to document `body/item.svelte` and the home page carousel.

## Why

- **Reusable visual frame**: Extracting the top-left / bottom-right L-corner border container into `components/body/item.svelte` allows future pages (such as Projects or Contact) to wrap text, images, or mixed cards in the same signature frame.
- **Clean multi-field home intro**: Using 4 concise slides with side arrows and bottom indicator dots keeps the home screen uncluttered while presenting all introductory sections in both English and Portuguese.

## Technologies Used

- Svelte 5 (`$state`, `$derived`, `Snippet`, `{@render}`, `{#key}`, `in:fly` from `svelte/transition`, `<svelte:window>`)
- Bootstrap `^5.3.9` flex/spacing utilities (`d-flex`, `flex-column`, `align-items-center`, `justify-content-center`, `gap-*`, `px-*`, `mt-*`, `border-0`, `bg-transparent`)
- CSS pseudo-elements (`::before`, `::after`) with `--color-*` theme variables

## Files Changed

| File | Action | Notes |
| --- | --- | --- |
| `src/lib/components/body/item.svelte` | Created | Reusable top-left / bottom-right corner-bordered container (`children`, `class`, `contentClass`) |
| `src/lib/locales/en_US.locale.json` | Modified | Added `home` (`aria` and 4 English slides) |
| `src/lib/locales/pt_BR.locale.json` | Modified | Added `home` (`aria` and 4 Portuguese slides) |
| `src/routes/+page.svelte` | Modified | Built 4-slide text carousel with `<Item>`, side arrows, keyboard nav, and bottom dots |
| `AGENTS.md` | Modified | Added `body/item.svelte` to directory structure and documented Section 4.6 |
| `modifications/home-body-and-reusable-item.md` | Created | Documentation log for this change |

## Code Details

- **Reusable frame (`src/lib/components/body/item.svelte`)**:

```svelte
<div class={`body-item ${className}`.trim()}>
	<div class={`body-item-content ${contentClass}`.trim()}>
		{@render children?.()}
	</div>
</div>
```

- **L-corner borders (`src/lib/components/body/item.svelte`)**:

```css
.body-item::before,
.body-item::after {
	content: '';
	position: absolute;
	width: min(46%, 18rem);
	height: 3.25rem;
	pointer-events: none;
	border-style: solid;
	border-color: var(--color-text-primary);
	border-width: 0;
	transition: border-color 0.2s ease;
}
```

## Verification

- Read and verified `item.svelte`, `+page.svelte`, `en_US.locale.json`, `pt_BR.locale.json`, `AGENTS.md`, and `modifications/home-body-and-reusable-item.md` after editing.
- Attempted `yarn check && yarn lint`; could not run in this environment because `run_command` failed with `connecting to sandbox server: read unix @->@: recvmsg: connection reset by peer`.
