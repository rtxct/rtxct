import type { SelectorMenuKey } from '../../selectors/__logic/selector-options.ts';

export function resolveNextMenu(
	current: SelectorMenuKey | null,
	menu: SelectorMenuKey,
	nextOpen: boolean
): SelectorMenuKey | null {
	if (nextOpen) return menu;
	if (current === menu) return null;
	return current;
}
