export type CarouselKeyAction = 'prev' | 'next' | null;

export function getCarouselKeyAction(event: KeyboardEvent): CarouselKeyAction {
	if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return null;
	if (
		event.target instanceof Element &&
		event.target.closest('input, textarea, select, [contenteditable="true"]')
	) {
		return null;
	}

	if (event.key === 'ArrowLeft') return 'prev';
	if (event.key === 'ArrowRight') return 'next';
	return null;
}
