<script lang="ts">
	import { onMount } from 'svelte';
	import { afterNavigate, onNavigate } from '$app/navigation';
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

	let orbEl = $state<HTMLButtonElement>();
	let metrics = $state(INITIAL_SCROLL_METRICS);
	let isDragging = $state(false);
	let isNavigating = $state(false);

	const isVisible = $derived(metrics.scrollable && !isNavigating);

	let wanderX = 0;
	let wanderY = 0;
	let activePointerId: number | null = null;
	let dragGrabOffsetY = 0;
	let navToken = 0;
	let postNavFrame: number | undefined;
	let revealFrame: number | undefined;

	function cancelNavFrames(): void {
		if (postNavFrame !== undefined) {
			window.cancelAnimationFrame(postNavFrame);
			postNavFrame = undefined;
		}
		if (revealFrame !== undefined) {
			window.cancelAnimationFrame(revealFrame);
			revealFrame = undefined;
		}
	}

	function applyOrbTransform(): void {
		if (!orbEl) return;
		orbEl.style.transform = `translate3d(${wanderX.toFixed(3)}px, ${(metrics.orbTop + wanderY).toFixed(3)}px, 0)`;
	}

	function syncMetrics(force = false): void {
		if (isNavigating && !force) return;
		metrics = computeScrollMetrics();
		applyOrbTransform();
	}

	function handleViewportChange(): void {
		syncMetrics();
	}

	function stopDragging(): void {
		isDragging = false;
		activePointerId = null;
		document.documentElement.classList.remove('is-orb-scrolling');
	}

	function handlePointerDown(event: PointerEvent): void {
		if (!metrics.scrollable || !orbEl) return;
		if (event.pointerType === 'mouse' && event.button !== 0) return;

		syncMetrics();

		activePointerId = event.pointerId;
		dragGrabOffsetY = event.clientY - metrics.orbCenterY;
		isDragging = true;
		document.documentElement.classList.add('is-orb-scrolling');
		orbEl.setPointerCapture(event.pointerId);
	}

	function handlePointerMove(event: PointerEvent): void {
		if (!isDragging || event.pointerId !== activePointerId) return;

		const nextTop = pointerYToScrollTop(event.clientY, dragGrabOffsetY, metrics);
		window.scrollTo({ top: nextTop, behavior: 'instant' });
		syncMetrics();
	}

	function handlePointerUp(event: PointerEvent): void {
		if (event.pointerId !== activePointerId) return;

		if (orbEl && orbEl.hasPointerCapture(event.pointerId)) {
			orbEl.releasePointerCapture(event.pointerId);
		}
		stopDragging();
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (!metrics.scrollable) return;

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

	onNavigate((navigation) => {
		if (!navigation.to || navigation.from?.url.pathname === navigation.to.url.pathname) {
			return;
		}

		const token = ++navToken;
		cancelNavFrames();

		if (isDragging) {
			if (orbEl && activePointerId !== null && orbEl.hasPointerCapture(activePointerId)) {
				orbEl.releasePointerCapture(activePointerId);
			}
			stopDragging();
		}

		isNavigating = true;
		orbEl?.classList.remove('is-visible');
		let didComplete = false;

		void navigation.complete
			.catch(() => undefined)
			.finally(() => {
				if (token === navToken && !didComplete) {
					cancelNavFrames();
					syncMetrics(true);
					isNavigating = false;
				}
			});

		return () => {
			if (token !== navToken) return;
			didComplete = true;
			postNavFrame = window.requestAnimationFrame(() => {
				if (token !== navToken) return;
				postNavFrame = undefined;
				syncMetrics(true);
				revealFrame = window.requestAnimationFrame(() => {
					if (token !== navToken) return;
					revealFrame = undefined;
					isNavigating = false;
				});
			});
		};
	});

	afterNavigate(() => {
		if (!isNavigating) {
			window.requestAnimationFrame(handleViewportChange);
		}
	});

	onMount(() => {
		syncMetrics(true);

		const resizeObserver = new ResizeObserver(handleViewportChange);
		resizeObserver.observe(document.body);

		window.addEventListener('scroll', handleViewportChange, { passive: true });
		window.addEventListener('resize', handleViewportChange, { passive: true });

		const stopWander = startOrbWander({
			isDragging: () => isDragging,
			isVisible: () => isVisible,
			onUpdate: ({ x, y }) => {
				wanderX = x;
				wanderY = y;
				applyOrbTransform();
			}
		});

		return () => {
			cancelNavFrames();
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
