import type { SelectorOption } from '#lib/components/utils/selector/logic/selector-types.ts';
import type { LocaleCode } from '#lib/i18n.svelte.ts';
import type { ThemeMode } from '#lib/theme.svelte.ts';

export type SelectorScope = 'desktop' | 'mobile';
export type SelectorMenuKey = 'theme' | 'locale' | 'mobile-theme' | 'mobile-locale';

export function getMenuKey(scope: SelectorScope, kind: 'theme' | 'locale'): SelectorMenuKey {
	if (scope === 'mobile') {
		return kind === 'theme' ? 'mobile-theme' : 'mobile-locale';
	}
	return kind;
}

export function buildThemeOptions(
	modes: readonly ThemeMode[],
	labels: Record<ThemeMode, string>
): SelectorOption<ThemeMode>[] {
	return modes.map((mode) => ({
		value: mode,
		label: labels[mode]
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
