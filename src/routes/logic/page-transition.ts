import type { OnNavigate } from '$app/navigation';

export const PAGE_FADE_OUT_MS = 140;
export const PAGE_FADE_IN_MS = 180;

const FADE_OUT_EASING = 'cubic-bezier(0, 0, 0.2, 1)';
const FADE_IN_EASING = 'cubic-bezier(0.22, 1, 0.36, 1)';

function prefersReducedMotion(): boolean {
	return (
		typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

/**
 * Coordinates crisp sequential fade-out / fade-in page transitions via `onNavigate`.
 */
export function createPageTransitionController(): {
	run: (
		navigation: OnNavigate,
		element: HTMLElement | undefined
	) => Promise<(() => void) | void> | void;
	reset: (element: HTMLElement | undefined) => void;
} {
	let activeToken = 0;
	let activeAnimation: Animation | null = null;

	function reset(element: HTMLElement | undefined): void {
		activeToken += 1;
		activeAnimation?.cancel();
		activeAnimation = null;

		if (!element) return;
		element.style.opacity = '';
		element.classList.remove('is-transitioning', 'is-leaving');
	}

	function run(
		navigation: OnNavigate,
		element: HTMLElement | undefined
	): Promise<(() => void) | void> | void {
		if (!element || !navigation.to) return;

		if (navigation.from?.url.pathname === navigation.to.url.pathname) {
			if (activeAnimation !== null || element.classList.contains('is-transitioning')) {
				reset(element);
			}
			return;
		}

		if (prefersReducedMotion() || typeof element.animate !== 'function') {
			reset(element);
			return;
		}

		const parsedOpacity = Number.parseFloat(window.getComputedStyle(element).opacity);
		const startOpacity = Number.isFinite(parsedOpacity)
			? Math.min(1, Math.max(0, parsedOpacity))
			: 1;

		const token = ++activeToken;
		activeAnimation?.cancel();
		activeAnimation = null;
		element.classList.add('is-transitioning', 'is-leaving');

		const outDuration =
			startOpacity <= 0.02 ? 0 : Math.max(40, Math.round(PAGE_FADE_OUT_MS * startOpacity));

		let didFadeIn = false;
		void navigation.complete
			.catch(() => undefined)
			.finally(() => {
				if (token === activeToken && !didFadeIn) {
					reset(element);
				}
			});

		return (async () => {
			if (outDuration > 0) {
				const fadeOut = element.animate([{ opacity: startOpacity }, { opacity: 0 }], {
					duration: outDuration,
					easing: FADE_OUT_EASING,
					fill: 'forwards'
				});
				activeAnimation = fadeOut;
				await fadeOut.finished.catch(() => undefined);

				if (token !== activeToken) return undefined;

				element.style.opacity = '0';
				fadeOut.cancel();
				if (activeAnimation === fadeOut) {
					activeAnimation = null;
				}
			} else {
				element.style.opacity = '0';
			}

			return () => {
				if (token !== activeToken) return;

				didFadeIn = true;
				element.classList.remove('is-leaving');

				const fadeIn = element.animate([{ opacity: 0 }, { opacity: 1 }], {
					duration: PAGE_FADE_IN_MS,
					easing: FADE_IN_EASING
				});
				element.style.opacity = '';
				activeAnimation = fadeIn;

				void fadeIn.finished
					.catch(() => undefined)
					.finally(() => {
						if (activeAnimation === fadeIn) {
							activeAnimation = null;
						}
						if (token === activeToken) {
							element.classList.remove('is-transitioning');
						}
					});
			};
		})();
	}

	return { run, reset };
}
