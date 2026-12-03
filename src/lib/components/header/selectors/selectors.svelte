<script lang="ts">
	import moonIcon from '#lib/assets/moon.svg';
	import sunIcon from '#lib/assets/sun.svg';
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
	<span
		class="selector-theme-icon"
		style:width={`${size}px`}
		style:height={`${size}px`}
		style:--icon-url={`url("${mode === 'dark' ? moonIcon : sunIcon}")`}
		aria-hidden="true"
	></span>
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
