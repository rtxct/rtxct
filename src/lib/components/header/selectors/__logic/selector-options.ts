import moonIcon from '#lib/assets/moon.svg';
import paletteIcon from '#lib/assets/palette.svg';
import sepiaIcon from '#lib/assets/sepia.svg';
import sunIcon from '#lib/assets/sun.svg';
import type { SelectorOption } from '#lib/components/utils/selector/__logic/selector-types.ts';
import type { LocaleCode } from '#lib/i18n.svelte.ts';
import type { ThemeMode } from '#lib/theme.svelte.ts';

export type SelectorScope = 'desktop' | 'mobile';
export type SelectorMenuKey = 'theme' | 'locale' | 'mobile-theme' | 'mobile-locale';

const THEME_ICONS: Record<string, string> = {
	dark: moonIcon,
	light: sunIcon,
	sepia: sepiaIcon
};

function formatFallbackThemeLabel(mode: string): string {
	return mode
		.split(/[-_\s]+/)
		.filter(Boolean)
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join(' ');
}

export function getThemeIconUrl(mode: ThemeMode): string {
	return THEME_ICONS[mode] ?? paletteIcon;
}

export function getMenuKey(scope: SelectorScope, kind: 'theme' | 'locale'): SelectorMenuKey {
	if (scope === 'mobile') {
		return kind === 'theme' ? 'mobile-theme' : 'mobile-locale';
	}
	return kind;
}

export function buildThemeOptions(
	modes: readonly ThemeMode[],
	labels: Record<string, string>
): SelectorOption<ThemeMode>[] {
	return modes.map((mode) => ({
		value: mode,
		label: labels[mode] ?? formatFallbackThemeLabel(mode)
	}));
}

export function buildLocaleOptions(
	locales: readonly { code: LocaleCode; abbreviation: string }[]
): SelectorOption<LocaleCode>[] {
	return locales.map((locale) => ({
		value: locale.code,
		label: locale.abbreviation
	}));
}
