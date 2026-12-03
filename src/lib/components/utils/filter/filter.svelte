<script lang="ts">
	import closeIcon from '#lib/assets/close.svg';
	import searchIcon from '#lib/assets/search.svg';
	import { hasFilterQuery } from './__logic/filter-helpers.ts';
	import './__styles/filter-field.css';
	import './__styles/filter-clear.css';

	interface Props {
		value?: string;
		placeholder: string;
		ariaLabel: string;
		clearAriaLabel?: string;
		class?: string;
	}

	let {
		value = $bindable(''),
		placeholder,
		ariaLabel,
		clearAriaLabel,
		class: className = ''
	}: Props = $props();

	function clearValue(): void {
		value = '';
	}
</script>

<div class={`filter-field d-flex align-items-center gap-2 ${className}`.trim()}>
	<span
		class="filter-icon flex-shrink-0"
		style:--icon-url={`url("${searchIcon}")`}
		aria-hidden="true"
	></span>

	<input
		type="search"
		class="filter-input w-100 border-0 bg-transparent"
		bind:value
		{placeholder}
		aria-label={ariaLabel}
	/>

	{#if hasFilterQuery(value)}
		<button
			type="button"
			class="filter-clear border-0 d-inline-flex align-items-center justify-content-center flex-shrink-0"
			onclick={clearValue}
			aria-label={clearAriaLabel ?? placeholder}
		>
			<span class="filter-clear-icon" style:--icon-url={`url("${closeIcon}")`} aria-hidden="true"
			></span>
		</button>
	{/if}
</div>
