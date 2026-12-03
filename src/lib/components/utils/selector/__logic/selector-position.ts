import type { SelectorOrigin } from './selector-types.ts';

export function getTriggerCenter(
	triggerEl: HTMLButtonElement | undefined
): SelectorOrigin | undefined {
	const rect = triggerEl?.getBoundingClientRect();
	if (!rect) return undefined;

	return {
		x: rect.left + rect.width / 2,
		y: rect.top + rect.height / 2
	};
}

export function isOutsideContainer(
	event: MouseEvent,
	containerEl: HTMLElement | undefined
): boolean {
	return event.target instanceof Node && !containerEl?.contains(event.target);
}
