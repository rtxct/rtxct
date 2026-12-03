export const ORB_SIZE_PX = 26;
export const ORB_HIT_PADDING_PX = 6;

const ORB_OUTER_SIZE_PX = ORB_SIZE_PX + ORB_HIT_PADDING_PX * 2;
const TRACK_BOTTOM_GAP_PX = 32;
const DESKTOP_TRACK_TOP_PX = 88;
const MOBILE_TRACK_TOP_PX = 76;
const MOBILE_BREAKPOINT_PX = 767.98;
const MIN_SCROLLABLE_PX = 4;

export interface ScrollMetrics {
	scrollTop: number;
	maxScroll: number;
	progress: number;
	scrollable: boolean;
	trackTop: number;
	trackBottom: number;
	orbTop: number;
	orbCenterY: number;
}

export const INITIAL_SCROLL_METRICS: ScrollMetrics = {
	scrollTop: 0,
	maxScroll: 0,
	progress: 0,
	scrollable: false,
	trackTop: DESKTOP_TRACK_TOP_PX,
	trackBottom: DESKTOP_TRACK_TOP_PX,
	orbTop: DESKTOP_TRACK_TOP_PX,
	orbCenterY: DESKTOP_TRACK_TOP_PX + ORB_OUTER_SIZE_PX / 2
};

export function computeScrollMetrics(): ScrollMetrics {
	if (typeof window === 'undefined' || typeof document === 'undefined') {
		return INITIAL_SCROLL_METRICS;
	}

	const viewportHeight = window.innerHeight;
	const docHeight = document.documentElement.scrollHeight;
	const maxScroll = Math.max(0, docHeight - viewportHeight);
	const scrollable = maxScroll > MIN_SCROLLABLE_PX;
	const scrollTop = Math.min(maxScroll, Math.max(0, window.scrollY));
	const progress = scrollable ? scrollTop / maxScroll : 0;

	const trackTop =
		window.innerWidth <= MOBILE_BREAKPOINT_PX ? MOBILE_TRACK_TOP_PX : DESKTOP_TRACK_TOP_PX;
	const trackBottom = Math.max(trackTop, viewportHeight - TRACK_BOTTOM_GAP_PX - ORB_OUTER_SIZE_PX);
	const orbTop = trackTop + progress * (trackBottom - trackTop);
	const orbCenterY = orbTop + ORB_OUTER_SIZE_PX / 2;

	return {
		scrollTop,
		maxScroll,
		progress,
		scrollable,
		trackTop,
		trackBottom,
		orbTop,
		orbCenterY
	};
}

export function pointerYToScrollTop(
	clientY: number,
	grabOffsetY: number,
	metrics: ScrollMetrics
): number {
	const halfOuter = ORB_OUTER_SIZE_PX / 2;
	const minCenter = metrics.trackTop + halfOuter;
	const maxCenter = metrics.trackBottom + halfOuter;
	const span = maxCenter - minCenter;

	if (span <= 0 || metrics.maxScroll <= 0) {
		return 0;
	}

	const desiredCenterY = clientY - grabOffsetY;
	const clampedProgress = Math.min(1, Math.max(0, (desiredCenterY - minCenter) / span));
	return clampedProgress * metrics.maxScroll;
}

export function getKeyboardScrollDelta(
	key: string,
	viewportHeight: number,
	maxScroll: number,
	currentScrollTop: number
): number | null {
	switch (key) {
		case 'ArrowDown':
			return 120;
		case 'ArrowUp':
			return -120;
		case 'PageDown':
			return viewportHeight * 0.8;
		case 'PageUp':
			return -viewportHeight * 0.8;
		case 'Home':
			return -currentScrollTop;
		case 'End':
			return maxScroll - currentScrollTop;
		default:
			return null;
	}
}
