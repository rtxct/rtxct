export type SlideDirection = 1 | -1;

export function getPrevIndex(activeIndex: number, length: number): number {
	return (activeIndex - 1 + length) % length;
}

export function getNextIndex(activeIndex: number, length: number): number {
	return (activeIndex + 1) % length;
}

export function getNavigationDirection(targetIndex: number, activeIndex: number): SlideDirection {
	return targetIndex > activeIndex ? 1 : -1;
}

export function getSlideTransitionDuration(): number {
	if (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		return 0;
	}
	return 240;
}
