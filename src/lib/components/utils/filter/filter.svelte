<script lang="ts">
	import { hasFilterQuery } from './logic/filter-helpers.ts';
	import './styles/filter-field.css';
	import './styles/filter-clear.css';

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
	<svg
		class="filter-icon flex-shrink-0"
		width="16"
		height="16"
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-width="2"
		stroke-linecap="round"
		stroke-linejoin="round"
		aria-hidden="true"
	>
		<circle cx="11" cy="11" r="7" />
		<path d="M20 20l-3.5-3.5" />
	</svg>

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
			<svg
				width="14"
				height="14"
				viewBox="0 0 24 24"
				fill="none"
				stroke="currentColor"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
				aria-hidden="true"
			>
				<path d="M18 6L6 18M6 6l12 12" />
			</svg>
		</button>
	{/if}
</div>
