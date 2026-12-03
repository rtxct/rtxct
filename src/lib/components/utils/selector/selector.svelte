<script lang="ts" module>
	export type {
		SelectorMenuAlign,
		SelectorOption,
		SelectorOrigin
	} from './__logic/selector-types.ts';
</script>

<script lang="ts" generics="T extends string">
	import type { Snippet } from 'svelte';
	import type {
		SelectorMenuAlign,
		SelectorOption,
		SelectorOrigin
	} from './__logic/selector-types.ts';
	import { getTriggerCenter, isOutsideContainer } from './__logic/selector-position.ts';
	import './__styles/selector-trigger.css';
	import './__styles/selector-menu.css';

	interface Props {
		options: readonly SelectorOption<T>[];
		value?: T;
		onSelect: (value: T, origin?: SelectorOrigin) => void;
		open?: boolean;
		onToggle?: (nextOpen: boolean) => void;
		showAllOptions?: boolean;
		align?: SelectorMenuAlign;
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
		showAllOptions = false,
		align = 'center',
		ariaLabel,
		title,
		trigger,
		option
	}: Props = $props();

	let internalOpen = $state(false);
	let containerEl = $state<HTMLDivElement>();
	let triggerEl = $state<HTMLButtonElement>();

	const isOpen = $derived(open ?? internalOpen);
	const currentOption = $derived(
		value === undefined ? options[0] : (options.find((item) => item.value === value) ?? options[0])
	);
	const availableOptions = $derived(
		showAllOptions || value === undefined ? options : options.filter((item) => item.value !== value)
	);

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
		const origin = getTriggerCenter(triggerEl);
		setOpen(false);
		onSelect(nextValue, origin);
	}

	function handleWindowClick(event: MouseEvent): void {
		if (isOpen && isOutsideContainer(event, containerEl)) {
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

	<div
		class="dropdown-menu selector-menu"
		class:show={isOpen}
		class:selector-menu-end={align === 'end'}
		role="menu"
		aria-label={ariaLabel}
	>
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
