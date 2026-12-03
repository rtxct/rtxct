<script lang="ts">
	import { fly } from 'svelte/transition';
	import Item from '#lib/components/body/item/item.svelte';
	import Arrow from '#lib/components/utils/arrow/arrow.svelte';
	import { homeTyping } from '#lib/effects/typing.svelte.ts';
	import { i18n } from '#lib/i18n.svelte.ts';
	import {
		getNavigationDirection,
		getNextIndex,
		getPrevIndex,
		getSlideTransitionDuration,
		type SlideDirection
	} from './__logic/home-carousel.ts';
	import { getCarouselKeyAction } from './__logic/home-keyboard.ts';
	import './__styles/home-stage.css';
	import './__styles/home-slide.css';
	import './__styles/home-arrows.css';
	import './__styles/home-dots.css';

	let activeIndex = $state(0);
	let direction = $state<SlideDirection>(1);

	const slides = $derived(i18n.t.home.slides);
	const currentSlide = $derived(slides[activeIndex] ?? slides[0]);
	const typed = $derived(homeTyping.getDisplay(currentSlide));

	$effect(() => {
		homeTyping.startSlide(currentSlide.id);
	});

	function prevSlide(): void {
		direction = -1;
		activeIndex = getPrevIndex(activeIndex, slides.length);
	}

	function nextSlide(): void {
		direction = 1;
		activeIndex = getNextIndex(activeIndex, slides.length);
	}

	function goToSlide(index: number): void {
		if (index === activeIndex) return;
		direction = getNavigationDirection(index, activeIndex);
		activeIndex = index;
	}

	function handleKeydown(event: KeyboardEvent): void {
		const action = getCarouselKeyAction(event);
		if (!action) return;

		event.preventDefault();
		if (action === 'prev') {
			prevSlide();
		} else {
			nextSlide();
		}
	}
</script>

<svelte:window onkeydown={handleKeydown} />

<main class="home-page d-flex flex-column align-items-center justify-content-center px-3 px-md-4">
	<section class="carousel-stage w-100" aria-label={i18n.t.home.aria.section}>
		<button
			type="button"
			class="home-arrow-btn arrow-prev border-0 bg-transparent"
			onclick={prevSlide}
			aria-label={i18n.t.home.aria.previous}
		>
			<Arrow direction="left" size={28} />
		</button>

		<div class="home-item-wrap">
			<Item>
				{#key activeIndex}
					<div
						class="slide-shell"
						data-theme-wave-surface
						in:fly={{ x: direction * 24, duration: getSlideTransitionDuration() }}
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
			class="home-arrow-btn arrow-next border-0 bg-transparent"
			onclick={nextSlide}
			aria-label={i18n.t.home.aria.next}
		>
			<Arrow direction="right" size={28} />
		</button>

		<div
			class="home-dots d-flex align-items-center justify-content-center gap-3"
			role="tablist"
			aria-label={i18n.t.home.aria.pagination}
		>
			{#each slides as slide, index (slide.id)}
				<button
					type="button"
					class="home-dot"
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
