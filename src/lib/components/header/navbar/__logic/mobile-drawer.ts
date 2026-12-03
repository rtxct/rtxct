import type { SelectorMenuKey } from '../../selectors/__logic/selector-options.ts';

export function getDrawerDuration(): number {
	if (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		return 0;
	}
	return 260;
}

export function isMobileSelectorMenu(menu: SelectorMenuKey | null): boolean {
	return menu === 'mobile-theme' || menu === 'mobile-locale';
}
