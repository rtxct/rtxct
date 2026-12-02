<script lang="ts" module>
	export interface SelectorOption<T extends string = string> {
		value: T;
		label: string;
	}

	export interface SelectorOrigin {
		x: number;
		y: number;
	}
</script>

<script lang="ts" generics="T extends string">
	import type { Snippet } from 'svelte';

	interface Props {
		options: readonly SelectorOption<T>[];
		value: T;
		onSelect: (value: T, origin?: SelectorOrigin) => void;
		open?: boolean;
		onToggle?: (nextOpen: boolean) => void;
		ariaLabel: string;
		title?: string;
		trigger?: Snippet<[SelectorOption<T>]>;
		option?: Snippet<[SelectorOption<T>]>;
	}

	let {
		options,
		value,
		onSelect,
		open,
		onToggle,
		ariaLabel,
		title,
		trigger,
		option
	}: Props = $props();

	let internalOpen = $state(false);
	let containerEl = $state<HTMLDivElement>();
	let triggerEl = $state<HTMLButtonElement>();

	const isOpen = $derived(open ?? internalOpen);
	const currentOption = $derived(options.find((item) => item.value === value) ?? options[0]);
	const availableOptions = $derived(options.filter((item) => item.value !== value));

	function setOpen(next: boolean): void {
		if (open === undefined) {
			internalOpen = next;
		}
		onToggle?.(next);
	}

	function toggle(): void {
		setOpen(!isOpen);
	}

	function handleSelect(nextValue: T): void {
		const rect = triggerEl?.getBoundingClientRect();
		const origin = rect
			? { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 }
			: undefined;
		setOpen(false);
		onSelect(nextValue, origin);
	}

	function handleWindowClick(event: MouseEvent): void {
		if (isOpen && event.target instanceof Node && !containerEl?.contains(event.target)) {
			setOpen(false);
		}
	}

	function handleWindowKeydown(event: KeyboardEvent): void {
		if (isOpen && event.key === 'Escape') {
			setOpen(false);
		}
	}
</script>

<svelte:window onclick={handleWindowClick} onkeydown={handleWindowKeydown} />

<div class="dropdown selector" bind:this={containerEl}>
	<button
		bind:this={triggerEl}
		type="button"
		class="selector-trigger"
		class:is-open={isOpen}
		onclick={toggle}
		aria-haspopup="menu"
		aria-expanded={isOpen}
		aria-label={ariaLabel}
		{title}
	>
		{#if trigger && currentOption}
			{@render trigger(currentOption)}
		{:else}
			{currentOption?.label}
		{/if}
	</button>

	<div class="dropdown-menu selector-menu" class:show={isOpen} role="menu" aria-label={ariaLabel}>
		{#each availableOptions as item (item.value)}
			<button
				type="button"
				class="dropdown-item selector-item"
				role="menuitem"
				onclick={() => handleSelect(item.value)}
			>
				{#if option}
					{@render option(item)}
				{:else}
					{item.label}
				{/if}
			</button>
		{/each}
	</div>
</div>

<style>
	.selector {
		display: inline-block;
	}

	.selector-trigger {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.25rem;
		height: 2.25rem;
		min-width: 2.25rem;
		min-height: 2.25rem;
		padding: 0;
		border-radius: 50%;
		border: 1px solid var(--color-border-subtle);
		background-color: var(--color-background-surface);
		color: var(--color-text-secondary);
		font: inherit;
		font-size: 0.75rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		line-height: 1;
		appearance: none;
		-webkit-appearance: none;
		flex-shrink: 0;
		transition:
			color 0.2s ease,
			border-color 0.2s ease,
			background-color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.selector-trigger:hover,
	.selector-trigger.is-open {
		color: var(--color-accent-primary);
		border-color: var(--color-accent-primary);
		background-color: var(--color-accent-tint);
	}

	.selector-trigger:hover {
		transform: scale(1.08);
	}

	.selector-trigger:active {
		transform: scale(0.94);
	}

	.selector-menu {
		--bs-dropdown-min-width: max-content;
		--bs-dropdown-padding-x: 0.25rem;
		--bs-dropdown-padding-y: 0.25rem;
		--bs-dropdown-bg: var(--color-background-surface);
		--bs-dropdown-color: var(--color-text-secondary);
		--bs-dropdown-border-color: var(--color-border-subtle);
		--bs-dropdown-border-radius: 0.75rem;
		--bs-dropdown-link-color: var(--color-text-secondary);
		--bs-dropdown-link-hover-color: var(--color-accent-primary);
		--bs-dropdown-link-hover-bg: var(--color-accent-tint);
		--bs-dropdown-link-active-color: var(--color-accent-primary);
		--bs-dropdown-link-active-bg: var(--color-accent-tint);
		--bs-dropdown-box-shadow: 0 0.5rem 1rem
			color-mix(in srgb, var(--color-background-recessed) 35%, transparent);
		background-color: var(--color-background-surface);
		border: 1px solid var(--color-border-subtle);
		color: var(--color-text-secondary);
		top: calc(100% + 0.5rem);
		left: 50%;
		transform: translateX(-50%);
		min-width: max-content;
		box-shadow: var(--bs-dropdown-box-shadow);
	}

	.selector-menu.show {
		display: flex;
		flex-direction: column;
		gap: 0.15rem;
	}

	.selector-item {
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		width: 100%;
		border: 0;
		border-radius: 0.5rem;
		padding: 0.35rem 0.65rem;
		background-color: transparent;
		color: var(--color-text-secondary);
		font: inherit;
		font-size: 0.85rem;
		white-space: nowrap;
		transition:
			color 0.18s ease,
			background-color 0.18s ease,
			transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.selector-item:hover,
	.selector-item:focus-visible {
		color: var(--color-accent-primary);
		background-color: var(--color-accent-tint);
	}

	.selector-item:hover {
		transform: scale(1.04);
	}

	.selector-item:active {
		transform: scale(0.96);
	}

	@media (prefers-reduced-motion: reduce) {
		.selector-trigger,
		.selector-item {
			transition: none;
		}

		.selector-trigger:hover,
		.selector-trigger:active,
		.selector-item:hover,
		.selector-item:active {
			transform: none;
		}
	}
</style>
