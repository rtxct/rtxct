export interface ModalProps {
	open: boolean;
	title?: string;
	message: string;
	primary?: string;
	secondary?: string;
	callback: () => void;
	onClose: () => void;
}

export function getModalTransitionDuration(baseMs: number): number {
	if (
		typeof window !== 'undefined' &&
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		return 0;
	}
	return baseMs;
}
