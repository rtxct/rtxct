export type IntroPhase = 'waiting' | 'entering' | 'done';

let hasPlayedIntro = false;

export function getInitialIntroPhase(): IntroPhase {
	if (typeof window === 'undefined') return 'waiting';
	if (hasPlayedIntro || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		return 'done';
	}
	return 'waiting';
}

export function scheduleIntroSequence(onEntering: () => void, onDone: () => void): () => void {
	hasPlayedIntro = true;

	let cancelled = false;
	let startTimer: number | undefined;
	let doneTimer: number | undefined;
	let rafId: number | undefined;

	const beginEnter = (): void => {
		if (cancelled) return;
		startTimer = window.setTimeout(() => {
			if (cancelled) return;
			rafId = window.requestAnimationFrame(() => {
				if (cancelled) return;
				onEntering();
				doneTimer = window.setTimeout(() => {
					if (!cancelled) {
						onDone();
					}
				}, 1150);
			});
		}, 220);
	};

	if (typeof document !== 'undefined' && document.fonts) {
		void document.fonts.ready.then(beginEnter);
	} else {
		beginEnter();
	}

	return () => {
		cancelled = true;
		if (startTimer !== undefined) window.clearTimeout(startTimer);
		if (doneTimer !== undefined) window.clearTimeout(doneTimer);
		if (rafId !== undefined) window.cancelAnimationFrame(rafId);
	};
}
