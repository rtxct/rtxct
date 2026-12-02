<script lang="ts">
	import { fly } from 'svelte/transition';
	import Item from '#lib/components/body/item.svelte';
	import { homeTyping } from '#lib/home-typing.svelte.ts';
	import { i18n } from '#lib/i18n.svelte.ts';

	let activeIndex = $state(0);
	let direction = $state<1 | -1>(1);

	const slides = $derived(i18n.t.home.slides);
	const currentSlide = $derived(slides[activeIndex] ?? slides[0]);
	const typed = $derived(homeTyping.getDisplay(currentSlide));

	$effect(() => {
		homeTyping.startSlide(currentSlide.id);
	});

	function prevSlide(): void {
		direction = -1;
		activeIndex = (activeIndex - 1 + slides.length) % slides.length;
	}

	function nextSlide(): void {
		direction = 1;
		activeIndex = (activeIndex + 1) % slides.length;
	}

	function goToSlide(index: number): void {
		if (index === activeIndex) return;
		direction = index > activeIndex ? 1 : -1;
		activeIndex = index;
	}

	function getTransitionDuration(): number {
		if (
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return 0;
		}
		return 240;
	}

	function handleKeydown(event: KeyboardEvent): void {
		if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
		if (
			event.target instanceof Element &&
			event.target.closest('input, textarea, select, [contenteditable="true"]')
		) {
			return;
		}

		if (event.key === 'ArrowLeft') {
			event.preventDefault();
			prevSlide();
		} else if (event.key === 'ArrowRight') {
			event.preventDefault();
			nextSlide();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

{#snippet arrowIcon(dir: 'prev' | 'next')}
	<svg
		width="28"
		height="28"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<path
			class="arrow-chevron-line arrow-chevron-first"
			d={dir === 'prev' ? 'M 18 7 L 13 12 L 18 17' : 'M 6 7 L 11 12 L 6 17'}
		/>
		<path
			class="arrow-chevron-line arrow-chevron-second"
			d={dir === 'prev' ? 'M 11 7 L 6 12 L 11 17' : 'M 13 7 L 18 12 L 13 17'}
		/>
	</svg>
{/snippet}

<main class="home-page d-flex flex-column align-items-center justify-content-center px-3 px-md-4">
	<section class="carousel-stage w-100" aria-label={i18n.t.home.aria.section}>
		<button
			type="button"
			class="arrow-btn arrow-prev border-0 bg-transparent"
			onclick={prevSlide}
			aria-label={i18n.t.home.aria.previous}
		>
			{@render arrowIcon('prev')}
		</button>

		<div class="home-item-wrap">
			<Item>
				{#key activeIndex}
					<div
						class="slide-shell"
						in:fly={{ x: direction * 24, duration: getTransitionDuration() }}
					>
						<div class="slide-stack">
							<div class="slide-layer slide-ghost" aria-hidden="true">
								<h2 class="slide-title">{currentSlide.title}</h2>
								<p class="slide-text">{currentSlide.body}</p>
							</div>

							<div class="slide-layer slide-live">
								<h2 class="slide-title">
									{typed.title}{#if !typed.done && typed.inTitle}<span
											class="typing-caret"
											aria-hidden="true"
										></span>{/if}
								</h2>
								<p class="slide-text">
									{typed.body}{#if !typed.done && !typed.inTitle}<span
											class="typing-caret"
											aria-hidden="true"
										></span>{/if}
								</p>
							</div>
						</div>

						<div class="slide-footer">
							{#if !typed.done}
								<button
									type="button"
									class="skip-btn"
									onclick={() => homeTyping.skipSlide(currentSlide.id)}
									aria-label={i18n.t.home.aria.skip}
								>
									{i18n.t.home.skip}
								</button>
							{/if}
						</div>
					</div>
				{/key}
			</Item>
		</div>

		<button
			type="button"
			class="arrow-btn arrow-next border-0 bg-transparent"
			onclick={nextSlide}
			aria-label={i18n.t.home.aria.next}
		>
			{@render arrowIcon('next')}
		</button>

		<div
			class="dots d-flex align-items-center justify-content-center gap-3"
			role="tablist"
			aria-label={i18n.t.home.aria.pagination}
		>
			{#each slides as slide, index (slide.id)}
				<button
					type="button"
					class="dot"
					class:active={index === activeIndex}
					role="tab"
					aria-selected={index === activeIndex}
					aria-label={`${i18n.t.home.aria.goToSlide} ${index + 1}`}
					onclick={() => goToSlide(index)}
				></button>
			{/each}
		</div>
	</section>
</main>

<style>
	.home-page {
		flex: 1;
		overflow-x: clip;
	}

	.carousel-stage {
		display: grid;
		grid-template-columns: auto minmax(0, 44rem) auto;
		grid-template-areas:
			'prev item next'
			'. dots .';
		align-items: center;
		justify-content: center;
		column-gap: 1.5rem;
		row-gap: 2.5rem;
	}

	.arrow-prev {
		grid-area: prev;
	}

	.home-item-wrap {
		grid-area: item;
		width: 100%;
	}

	.arrow-next {
		grid-area: next;
	}

	.dots {
		grid-area: dots;
	}

	.slide-stack {
		display: grid;
		min-height: 14rem;
	}

	.slide-layer {
		grid-area: 1 / 1;
	}

	.slide-ghost {
		visibility: hidden;
		pointer-events: none;
		user-select: none;
	}

	.slide-title {
		color: var(--color-text-primary);
		font-size: 1.15rem;
		font-weight: 600;
		margin-bottom: 1.25rem;
		transition: color 0.3s ease;
	}

	.slide-text {
		color: var(--color-text-secondary);
		font-size: 0.95rem;
		line-height: 1.75;
		margin: 0;
		transition: color 0.3s ease;
	}

	.typing-caret {
		display: inline-block;
		width: 2px;
		height: 1.05em;
		margin-left: 0.15rem;
		vertical-align: text-bottom;
		background-color: var(--color-accent-primary);
		animation: caret-blink 0.9s steps(2, start) infinite;
	}

	@keyframes caret-blink {
		0%,
		49% {
			opacity: 1;
		}
		50%,
		100% {
			opacity: 0;
		}
	}

	.slide-footer {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		min-height: 1.75rem;
		margin-top: 1.25rem;
	}

	.skip-btn {
		padding: 0.25rem 0.7rem;
		border: 1px solid var(--color-border-subtle);
		border-radius: 999px;
		background-color: var(--color-background-surface);
		color: var(--color-text-secondary);
		font: inherit;
		font-size: 0.75rem;
		line-height: 1.2;
		transition:
			color 0.2s ease,
			border-color 0.2s ease,
			background-color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.skip-btn:hover {
		color: var(--color-accent-primary);
		border-color: var(--color-accent-primary);
		background-color: var(--color-accent-tint);
		transform: scale(1.06);
	}

	.skip-btn:active {
		transform: scale(0.94);
	}

	.arrow-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		padding: 1rem;
		color: var(--color-text-secondary);
		flex-shrink: 0;
		transition:
			color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.arrow-btn:hover {
		color: var(--color-accent-primary);
		transform: scale(1.12);
	}

	.arrow-btn:active {
		transform: scale(0.92);
	}

	.arrow-chevron-line {
		opacity: 0.15;
		animation: arrow-cascade 1.6s ease-in-out infinite;
	}

	.arrow-chevron-first {
		animation-delay: 0s;
	}

	.arrow-chevron-second {
		animation-delay: 0.35s;
	}

	@keyframes arrow-cascade {
		0%,
		100% {
			opacity: 0.15;
		}
		40% {
			opacity: 1;
		}
		75% {
			opacity: 0.15;
		}
	}

	.dot {
		width: 0.7rem;
		height: 0.7rem;
		padding: 0;
		border-radius: 50%;
		border: 1.5px solid var(--color-text-secondary);
		background-color: transparent;
		appearance: none;
		-webkit-appearance: none;
		transition:
			border-color 0.2s ease,
			background-color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.dot:hover {
		border-color: var(--color-text-primary);
		transform: scale(1.2);
	}

	.dot:active {
		transform: scale(0.9);
	}

	.dot.active {
		border-color: var(--color-accent-primary);
		background-color: var(--color-accent-primary);
	}

	@media (max-width: 991.98px) {
		.carousel-stage {
			column-gap: 0.75rem;
			row-gap: 2rem;
		}
	}

	@media (max-width: 767.98px) {
		.home-page {
			padding-block: 1.25rem;
		}

		.carousel-stage {
			grid-template-columns: auto 1fr auto;
			grid-template-areas:
				'item item item'
				'prev dots next';
			max-width: 24rem;
			column-gap: 0.5rem;
			row-gap: 1.25rem;
		}

		.slide-stack {
			min-height: 17rem;
		}

		.slide-title {
			font-size: 1.05rem;
			margin-bottom: 0.9rem;
		}

		.slide-text {
			font-size: 0.9rem;
			line-height: 1.7;
		}

		.arrow-btn {
			padding: 0.75rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.typing-caret {
			animation: none;
		}

		.arrow-chevron-line {
			animation: none;
			opacity: 1;
		}

		.slide-title,
		.slide-text,
		.skip-btn,
		.arrow-btn,
		.dot {
			transition: none;
		}

		.skip-btn:hover,
		.skip-btn:active,
		.arrow-btn:hover,
		.arrow-btn:active,
		.dot:hover,
		.dot:active {
			transform: none;
		}
	}
</style>
