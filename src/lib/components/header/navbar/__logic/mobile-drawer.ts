import type { SelectorMenuKey } from '../../selectors/__logic/selector-options.ts';

export const DRAWER_TRANSITION_MS = 200;

export function getDrawerDuration(): number {
	if (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		return 0;
	}
	return DRAWER_TRANSITION_MS;
}

export function isMobileSelectorMenu(menu: SelectorMenuKey | null): boolean {
	return menu === 'mobile-theme' || menu === 'mobile-locale';
}

export function isPrimaryNavigationClick(event: MouseEvent): boolean {
	return (
		!event.defaultPrevented &&
		event.button === 0 &&
		!event.metaKey &&
		!event.ctrlKey &&
		!event.shiftKey &&
		!event.altKey
	);
}
