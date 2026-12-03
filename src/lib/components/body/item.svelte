<script lang="ts" module>
	let hasPlayedIntro = false;
</script>

<script lang="ts">
	import { onMount, type Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
		class?: string;
		contentClass?: string;
		compact?: boolean;
	}

	type IntroPhase = 'waiting' | 'entering' | 'done';

	let { children, class: className = '', contentClass = '', compact = false }: Props = $props();

	const initialPhase: IntroPhase =
		typeof window === 'undefined'
			? 'waiting'
			: hasPlayedIntro || window.matchMedia('(prefers-reduced-motion: reduce)').matches
				? 'done'
				: 'waiting';

	let introPhase = $state<IntroPhase>(initialPhase);

	onMount(() => {
		if (introPhase !== 'waiting') return;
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
					introPhase = 'entering';
					doneTimer = window.setTimeout(() => {
						if (!cancelled) {
							introPhase = 'done';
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
	});
</script>

<div
	class={`body-item ${className}`.trim()}
	class:compact
	class:intro-waiting={introPhase === 'waiting'}
	class:intro-entering={introPhase === 'entering'}
>
	<div class={`body-item-content ${contentClass}`.trim()}>
		{@render children?.()}
	</div>
</div>

<style>
	.body-item {
		--corner-offset: 12px;
		position: relative;
		width: 100%;
		padding: 2.25rem 2.75rem;
	}

	.body-item::before,
	.body-item::after {
		content: '';
		position: absolute;
		width: min(46%, 18rem);
		height: 3.25rem;
		pointer-events: none;
		border-style: solid;
		border-color: var(--color-text-primary);
		border-width: 0;
		transition:
			transform 0.25s cubic-bezier(0.22, 1, 0.36, 1),
			border-color 0.2s ease;
	}

	.body-item::before {
		top: 0;
		left: 0;
		border-top-width: 2px;
		border-left-width: 2px;
	}

	.body-item::after {
		right: 0;
		bottom: 0;
		border-right-width: 2px;
		border-bottom-width: 2px;
	}

	.body-item.intro-waiting::before {
		opacity: 0;
		transform: translate(calc(-1 * var(--corner-offset)), calc(-1 * var(--corner-offset)));
		transition: none;
	}

	.body-item.intro-waiting::after {
		opacity: 0;
		transform: translate(var(--corner-offset), var(--corner-offset));
		transition: none;
	}

	.body-item.intro-entering::before,
	.body-item.intro-entering::after {
		opacity: 1;
		transform: translate(0, 0);
		transition:
			opacity 1.1s ease-out,
			transform 1.1s cubic-bezier(0.25, 0.8, 0.25, 1),
			border-color 0.2s ease;
	}

	.body-item:not(.intro-waiting):not(.intro-entering):hover::before {
		transform: translate(calc(-1 * var(--corner-offset)), calc(-1 * var(--corner-offset)));
	}

	.body-item:not(.intro-waiting):not(.intro-entering):hover::after {
		transform: translate(var(--corner-offset), var(--corner-offset));
	}

	.body-item-content {
		width: 100%;
	}

	.body-item.compact {
		--corner-offset: 8px;
		height: 100%;
		display: flex;
		flex-direction: column;
		padding: 0.9rem;
	}

	.body-item.compact::before,
	.body-item.compact::after {
		width: min(48%, 9rem);
		height: 2.25rem;
	}

	.body-item.compact .body-item-content {
		flex: 1;
		display: flex;
		flex-direction: column;
	}

	@media (max-width: 991.98px) {
		.body-item {
			padding: 1.75rem 2rem;
		}
	}

	@media (max-width: 767.98px) {
		.body-item {
			--corner-offset: 8px;
			padding: 1.5rem 1.35rem;
		}

		.body-item::before,
		.body-item::after {
			width: min(46%, 10rem);
			height: 2.5rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.body-item::before,
		.body-item::after,
		.body-item.intro-entering::before,
		.body-item.intro-entering::after {
			transition: none;
		}

		.body-item.intro-waiting::before,
		.body-item.intro-waiting::after {
			opacity: 1;
			transform: none;
		}

		.body-item:not(.intro-waiting):not(.intro-entering):hover::before,
		.body-item:not(.intro-waiting):not(.intro-entering):hover::after {
			transform: none;
		}
	}
</style>
