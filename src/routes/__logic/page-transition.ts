import type { BeforeNavigate, OnNavigate } from '$app/navigation';

export const PAGE_FADE_OUT_MS = 180;
export const PAGE_FADE_IN_MS = 240;

const FADE_OUT_EASING = 'cubic-bezier(0, 0, 0.2, 1)';
const FADE_IN_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';
const TRANSITION_TIMEOUT_BUFFER_MS = 40;
const LEAVE_SAFETY_TIMEOUT_MS = 2000;

interface PendingLeave {
	token: number;
	pathname: string;
	promise: Promise<void>;
	safetyTimer: number;
}

function prefersReducedMotion(): boolean {
	return (
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

/**
 * Coordinates instant-on-tap fade-out (`beforeNavigate`) and blink-free fade-in (`onNavigate`)
 * using CSS opacity + `visibility: hidden` across two rAF paint-settle frames.
 */
export function createPageTransitionController(): {
	prepare: (navigation: BeforeNavigate, element: HTMLElement | undefined) => void;
	run: (
		navigation: OnNavigate,
		element: HTMLElement | undefined
	) => Promise<(() => void) | void> | void;
	reset: (element: HTMLElement | undefined) => void;
} {
	let activeToken = 0;
	let fadeInFrame1: number | undefined;
	let fadeInFrame2: number | undefined;
	let activeCleanup: (() => void) | null = null;
	let pendingLeave: PendingLeave | null = null;

	function cancelFadeInFrames(): void {
		if (fadeInFrame1 !== undefined) {
			window.cancelAnimationFrame(fadeInFrame1);
			fadeInFrame1 = undefined;
		}
		if (fadeInFrame2 !== undefined) {
			window.cancelAnimationFrame(fadeInFrame2);
			fadeInFrame2 = undefined;
		}
	}

	function clearPendingLeave(): void {
		if (!pendingLeave) return;
		window.clearTimeout(pendingLeave.safetyTimer);
		pendingLeave = null;
	}

	function clearActiveTransition(): void {
		activeCleanup?.();
		activeCleanup = null;
	}

	function waitForOpacityTransition(element: HTMLElement, durationMs: number): Promise<void> {
		clearActiveTransition();

		return new Promise((resolve) => {
			let settled = false;
			let timerId: number | undefined;

			const finish = (): void => {
				if (settled) return;
				settled = true;
				element.removeEventListener('transitionend', handleTransitionEnd);
				if (timerId !== undefined) {
					window.clearTimeout(timerId);
					timerId = undefined;
				}
				if (activeCleanup === finish) {
					activeCleanup = null;
				}
				resolve();
			};

			const handleTransitionEnd = (event: TransitionEvent): void => {
				if (event.target === element && event.propertyName === 'opacity') {
					finish();
				}
			};

			activeCleanup = finish;
			element.addEventListener('transitionend', handleTransitionEnd);
			timerId = window.setTimeout(finish, durationMs + TRANSITION_TIMEOUT_BUFFER_MS);
		});
	}

	function reset(element: HTMLElement | undefined): void {
		activeToken += 1;
		cancelFadeInFrames();
		clearPendingLeave();
		clearActiveTransition();

		if (!element) return;
		element.style.transition = '';
		element.style.opacity = '';
		element.style.visibility = '';
		element.classList.remove('is-leaving');
	}

	function startLeave(element: HTMLElement, targetPathname: string): PendingLeave {
		const parsedOpacity = Number.parseFloat(window.getComputedStyle(element).opacity);
		const startOpacity = Number.isFinite(parsedOpacity)
			? Math.min(1, Math.max(0, parsedOpacity))
			: 1;

		const token = ++activeToken;
		cancelFadeInFrames();
		clearPendingLeave();
		clearActiveTransition();
		element.classList.add('is-leaving');

		const outDuration =
			startOpacity <= 0.02 ? 0 : Math.max(40, Math.round(PAGE_FADE_OUT_MS * startOpacity));

		const promise = (async () => {
			if (outDuration > 0) {
				element.style.transition = 'none';
				element.style.opacity = String(startOpacity);
				void element.offsetHeight;
				element.style.transition = `opacity ${outDuration}ms ${FADE_OUT_EASING}`;
				element.style.opacity = '0';

				await waitForOpacityTransition(element, outDuration);
				if (token !== activeToken) return;
			}

			element.style.transition = '';
			element.style.opacity = '0';
			element.style.visibility = 'hidden';
		})();

		const safetyTimer = window.setTimeout(() => {
			if (token === activeToken) {
				reset(element);
			}
		}, LEAVE_SAFETY_TIMEOUT_MS);

		const leave: PendingLeave = {
			token,
			pathname: targetPathname,
			promise,
			safetyTimer
		};
		pendingLeave = leave;
		return leave;
	}

	function prepare(navigation: BeforeNavigate, element: HTMLElement | undefined): void {
		if (!element || !navigation.to || navigation.willUnload) return;
		if (navigation.from?.url.pathname === navigation.to.url.pathname) return;

		if (prefersReducedMotion()) {
			reset(element);
			return;
		}

		startLeave(element, navigation.to.url.pathname);
	}

	function run(
		navigation: OnNavigate,
		element: HTMLElement | undefined
	): Promise<(() => void) | void> | void {
		if (!element || !navigation.to) return;

		if (navigation.from?.url.pathname === navigation.to.url.pathname) {
			if (
				pendingLeave !== null ||
				activeCleanup !== null ||
				element.classList.contains('is-leaving')
			) {
				reset(element);
			}
			return;
		}

		if (prefersReducedMotion()) {
			reset(element);
			return;
		}

		const targetPathname = navigation.to.url.pathname;
		let claimed: PendingLeave;

		if (pendingLeave && pendingLeave.pathname === targetPathname) {
			claimed = pendingLeave;
			pendingLeave = null;
			window.clearTimeout(claimed.safetyTimer);
		} else {
			claimed = startLeave(element, targetPathname);
			pendingLeave = null;
			window.clearTimeout(claimed.safetyTimer);
		}

		const { token, promise: leavePromise } = claimed;

		let didFadeIn = false;
		void navigation.complete
			.catch(() => undefined)
			.finally(() => {
				if (token === activeToken && !didFadeIn) {
					reset(element);
				}
			});

		return (async () => {
			await leavePromise;
			if (token !== activeToken) return undefined;

			element.style.transition = '';
			element.style.opacity = '0';
			element.style.visibility = 'hidden';

			return () => {
				if (token !== activeToken) return;

				didFadeIn = true;
				element.classList.remove('is-leaving');
				element.style.opacity = '0';
				element.style.visibility = 'hidden';

				fadeInFrame1 = window.requestAnimationFrame(() => {
					if (token !== activeToken) return;
					fadeInFrame1 = undefined;

					fadeInFrame2 = window.requestAnimationFrame(() => {
						if (token !== activeToken) return;
						fadeInFrame2 = undefined;

						element.style.transition = 'none';
						element.style.opacity = '0';
						element.style.visibility = '';
						void element.offsetHeight;
						element.style.transition = `opacity ${PAGE_FADE_IN_MS}ms ${FADE_IN_EASING}`;
						element.style.opacity = '1';

						void waitForOpacityTransition(element, PAGE_FADE_IN_MS).then(() => {
							if (token === activeToken) {
								element.style.transition = '';
								element.style.opacity = '';
								element.style.visibility = '';
							}
						});
					});
				});
			};
		})();
	}

	return { prepare, run, reset };
}
