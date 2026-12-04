export const TOAST_DURATION_MS = 3000;
export const TOAST_FADE_MS = 220;

export interface ToastProps {
	message: string;
	/** Increment to show a new toast; `0` shows nothing. */
	toastKey: number;
	duration?: number;
}

export interface ToastEntry {
	id: number;
	message: string;
}

export function getToastFadeDuration(): number {
	if (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		return 0;
	}
	return TOAST_FADE_MS;
}
