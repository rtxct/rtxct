<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate, beforeNavigate, onNavigate } from '$app/navigation';
	import { i18n } from '#lib/i18n.svelte.ts';
	import {
		computeScrollMetrics,
		getKeyboardScrollDelta,
		INITIAL_SCROLL_METRICS,
		pointerYToScrollTop
	} from './__logic/scroll-metrics.ts';
	import { startOrbWander } from './__logic/scroll-wander.ts';
	import './__styles/scroll-hiding.css';
	import './__styles/scroll-orb.css';

	const ORB_FOLLOW_SPEED = 18;
	const POST_NAV_REVEAL_DELAY_MS = 280;
	const BEFORE_NAV_SAFETY_TIMEOUT_MS = 2000;

	let orbEl = $state<HTMLButtonElement>();
	let metrics = $state(INITIAL_SCROLL_METRICS);
	let isDragging = $state(false);
	let isNavigating = $state(false);
	let isPageReady = $state(false);

	const isVisible = $derived(isPageReady && metrics.scrollable && !isNavigating);

	let displayOrbTop = INITIAL_SCROLL_METRICS.orbTop;
	let reducedMotion = false;
	let wanderX = 0;
	let wanderY = 0;
	let activePointerId: number | null = null;
	let dragGrabOffsetY = 0;
	let navToken = 0;
	let postNavFrame: number | undefined;
	let revealFrame: number | undefined;
	let revealTimer: number | undefined;
	let beforeNavSafetyTimer: number | undefined;

	function cancelNavTimers(): void {
		if (postNavFrame !== undefined) {
			window.cancelAnimationFrame(postNavFrame);
			postNavFrame = undefined;
		}
		if (revealFrame !== undefined) {
			window.cancelAnimationFrame(revealFrame);
			revealFrame = undefined;
		}
		if (revealTimer !== undefined) {
			window.clearTimeout(revealTimer);
			revealTimer = undefined;
		}
		if (beforeNavSafetyTimer !== undefined) {
			window.clearTimeout(beforeNavSafetyTimer);
			beforeNavSafetyTimer = undefined;
		}
	}

	function applyOrbTransform(): void {
		if (!orbEl) return;
		orbEl.style.transform = `translate3d(${wanderX.toFixed(3)}px, ${(displayOrbTop + wanderY).toFixed(3)}px, 0)`;
	}

	function syncMetrics(force = false, snap = false): void {
		if (isNavigating && !force) return;

		const wasScrollable = metrics.scrollable;
		metrics = computeScrollMetrics();

		if (!metrics.scrollable && isDragging) {
			stopDragging();
		}

		if (snap || isDragging || reducedMotion || (!wasScrollable && metrics.scrollable)) {
			displayOrbTop = metrics.orbTop;
			applyOrbTransform();
		}
	}

	function handleViewportChange(): void {
		syncMetrics();
	}

	function stopDragging(): void {
		if (orbEl && activePointerId !== null && orbEl.hasPointerCapture(activePointerId)) {
			orbEl.releasePointerCapture(activePointerId);
		}
		isDragging = false;
		activePointerId = null;
		document.documentElement.classList.remove('is-orb-scrolling');
	}

	function hideForNavigation(): number {
		const token = ++navToken;
		cancelNavTimers();

		if (isDragging) {
			stopDragging();
		}

		isNavigating = true;
		orbEl?.classList.remove('is-visible');
		return token;
	}

	function scheduleReveal(token: number, delayMs: number): void {
		const beginSnapAndReveal = (): void => {
			if (token !== navToken) return;
			postNavFrame = window.requestAnimationFrame(() => {
				if (token !== navToken) return;
				postNavFrame = undefined;
				syncMetrics(true, true);
				revealFrame = window.requestAnimationFrame(() => {
					if (token !== navToken) return;
					revealFrame = undefined;
					isNavigating = false;
				});
			});
		};

		if (delayMs <= 0) {
			beginSnapAndReveal();
			return;
		}

		revealTimer = window.setTimeout(() => {
			revealTimer = undefined;
			beginSnapAndReveal();
		}, delayMs);
	}

	function handlePointerDown(event: PointerEvent): void {
		if (!isVisible || !orbEl) return;
		if (event.pointerType === 'mouse' && event.button !== 0) return;

		syncMetrics();

		const rect = orbEl.getBoundingClientRect();
		activePointerId = event.pointerId;
		dragGrabOffsetY = event.clientY - (rect.top + rect.height / 2);
		displayOrbTop = metrics.orbTop;
		applyOrbTransform();
		isDragging = true;
		document.documentElement.classList.add('is-orb-scrolling');
		orbEl.setPointerCapture(event.pointerId);
	}

	function handlePointerMove(event: PointerEvent): void {
		if (!isDragging || event.pointerId !== activePointerId) return;

		const nextTop = pointerYToScrollTop(event.clientY, dragGrabOffsetY, metrics);
		window.scrollTo({ top: nextTop, behavior: 'instant' });
		syncMetrics(false, true);
	}

	function handlePointerUp(event: PointerEvent): void {
		if (event.pointerId !== activePointerId) return;
		stopDragging();
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (!isVisible) return;

		const delta = getKeyboardScrollDelta(
			event.key,
			window.innerHeight,
			metrics.maxScroll,
			metrics.scrollTop
		);
		if (delta === null) return;

		event.preventDefault();
		window.scrollBy({ top: delta, behavior: 'smooth' });
	}

	beforeNavigate((navigation) => {
		if (!navigation.to || navigation.willUnload) return;
		if (navigation.from?.url.pathname === navigation.to.url.pathname) return;

		const token = hideForNavigation();
		beforeNavSafetyTimer = window.setTimeout(() => {
			if (token !== navToken) return;
			beforeNavSafetyTimer = undefined;
			syncMetrics(true, true);
			isNavigating = false;
		}, BEFORE_NAV_SAFETY_TIMEOUT_MS);
	});

	onNavigate((navigation) => {
		if (!navigation.to || navigation.from?.url.pathname === navigation.to.url.pathname) {
			return;
		}

		const token = hideForNavigation();
		let didComplete = false;

		void navigation.complete
			.catch(() => undefined)
			.finally(() => {
				if (token === navToken && !didComplete) {
					cancelNavTimers();
					syncMetrics(true, true);
					isNavigating = false;
				}
			});

		return () => {
			if (token !== navToken) return;
			didComplete = true;
			scheduleReveal(token, reducedMotion ? 0 : POST_NAV_REVEAL_DELAY_MS);
		};
	});

	afterNavigate(() => {
		if (isPageReady && !isNavigating) {
			window.requestAnimationFrame(handleViewportChange);
		}
	});

	onMount(() => {
		let mounted = true;
		let mountRevealFrame: number | undefined;
		let handleWindowLoad: (() => void) | undefined;

		reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		syncMetrics(true, true);

		const waitForWindowLoad =
			document.readyState === 'complete'
				? Promise.resolve()
				: new Promise<void>((resolve) => {
						handleWindowLoad = () => {
							handleWindowLoad = undefined;
							resolve();
						};
						window.addEventListener('load', handleWindowLoad, { once: true });
					});

		const waitForFonts =
			typeof document.fonts !== 'undefined'
				? document.fonts.ready.catch(() => undefined)
				: Promise.resolve();

		void Promise.all([waitForWindowLoad, waitForFonts]).then(() => {
			if (!mounted) return;
			mountRevealFrame = window.requestAnimationFrame(() => {
				if (!mounted) return;
				mountRevealFrame = undefined;
				syncMetrics(true, true);
				isPageReady = true;
			});
		});

		const resizeObserver = new ResizeObserver(handleViewportChange);
		resizeObserver.observe(document.body);

		window.addEventListener('scroll', handleViewportChange, { passive: true });
		window.addEventListener('resize', handleViewportChange, { passive: true });

		const stopWander = startOrbWander({
			isDragging: () => isDragging,
			isVisible: () => isVisible,
			onUpdate: ({ x, y }, dtSeconds) => {
				wanderX = x;
				wanderY = y;
				if (isDragging || isNavigating || !isPageReady || dtSeconds <= 0) {
					displayOrbTop = metrics.orbTop;
				} else {
					const diff = metrics.orbTop - displayOrbTop;
					if (Math.abs(diff) < 0.08) {
						displayOrbTop = metrics.orbTop;
					} else {
						displayOrbTop += diff * (1 - Math.exp(-ORB_FOLLOW_SPEED * dtSeconds));
					}
				}
				applyOrbTransform();
			}
		});

		return () => {
			mounted = false;
			if (handleWindowLoad) {
				window.removeEventListener('load', handleWindowLoad);
			}
			if (mountRevealFrame !== undefined) {
				window.cancelAnimationFrame(mountRevealFrame);
			}
			cancelNavTimers();
			stopWander();
			resizeObserver.disconnect();
			window.removeEventListener('scroll', handleViewportChange);
			window.removeEventListener('resize', handleViewportChange);
			stopDragging();
		};
	});
</script>

<button
	type="button"
	bind:this={orbEl}
	class="scroll-orb"
	class:is-visible={isVisible}
	class:is-dragging={isDragging}
	aria-label={i18n.t.scroll.ariaLabel}
	aria-hidden={!isVisible}
	tabindex={isVisible ? 0 : -1}
	onpointerdown={handlePointerDown}
	onpointermove={handlePointerMove}
	onpointerup={handlePointerUp}
	onpointercancel={handlePointerUp}
	onkeydown={handleKeydown}
>
	<span class="scroll-orb-core" aria-hidden="true"></span>
</button>
