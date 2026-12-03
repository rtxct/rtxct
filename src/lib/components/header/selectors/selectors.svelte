<script lang="ts">
	import type {
		SelectorOption,
		SelectorOrigin
	} from '#lib/components/utils/selector/logic/selector-types.ts';
	import Selector from '#lib/components/utils/selector/selector.svelte';
	import { i18n, type LocaleCode } from '#lib/i18n.svelte.ts';
	import { theme, type ThemeMode } from '#lib/theme.svelte.ts';
	import {
		buildLocaleOptions,
		buildThemeOptions,
		getMenuKey,
		type SelectorMenuKey,
		type SelectorScope
	} from './logic/selector-options.ts';
	import './styles/selectors.css';

	interface Props {
		scope?: SelectorScope;
		openMenu: SelectorMenuKey | null;
		onToggle: (menu: SelectorMenuKey, nextOpen: boolean) => void;
	}

	let { scope = 'desktop', openMenu, onToggle }: Props = $props();

	const themeOptions = $derived(buildThemeOptions(theme.modes, i18n.t.navbar.themes));
	const localeOptions = $derived(buildLocaleOptions(i18n.locales));

	const themeMenuKey = $derived(getMenuKey(scope, 'theme'));
	const localeMenuKey = $derived(getMenuKey(scope, 'locale'));
</script>

{#snippet themeIcon(mode: ThemeMode, size: number)}
	{#if mode === 'dark'}
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
		</svg>
	{:else}
		<svg
			width={size}
			height={size}
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<circle cx="12" cy="12" r="4" />
			<path
				d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
			/>
		</svg>
	{/if}
{/snippet}

<div
	class={scope === 'mobile' ? 'header-selectors-mobile' : 'header-selectors'}
	data-theme-immediate
>
	<Selector
		options={themeOptions}
		value={theme.mode}
		onSelect={(mode: ThemeMode, origin?: SelectorOrigin) => theme.setMode(mode, origin)}
		open={openMenu === themeMenuKey}
		onToggle={(next: boolean) => onToggle(themeMenuKey, next)}
		ariaLabel={i18n.t.navbar.aria.selectTheme}
		title={i18n.t.navbar.aria.theme}
	>
		{#snippet trigger(selected: SelectorOption<ThemeMode>)}
			{@render themeIcon(selected.value, 17)}
		{/snippet}
		{#snippet option(item: SelectorOption<ThemeMode>)}
			{@render themeIcon(item.value, 15)}
			<span>{item.label}</span>
		{/snippet}
	</Selector>

	<Selector
		options={localeOptions}
		value={i18n.lang}
		onSelect={(code: LocaleCode) => {
			i18n.lang = code;
		}}
		open={openMenu === localeMenuKey}
		onToggle={(next: boolean) => onToggle(localeMenuKey, next)}
		ariaLabel={i18n.t.navbar.aria.selectLocale}
		title={i18n.t.navbar.aria.language}
	/>
</div>
