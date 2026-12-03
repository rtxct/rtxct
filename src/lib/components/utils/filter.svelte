<script lang="ts">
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

	{#if value.length > 0}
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

<style>
	.filter-field {
		width: 100%;
		padding: 0.55rem 0.9rem;
		border-radius: 0.85rem;
		background-color: var(--color-background-surface);
		border: 1px solid var(--color-border-subtle);
		color: var(--color-text-primary);
		transition:
			border-color 0.2s ease,
			background-color 0.25s ease;
	}

	.filter-field:focus-within {
		border-color: var(--color-accent-primary);
	}

	.filter-icon {
		color: var(--color-text-muted);
		transition: color 0.2s ease;
	}

	.filter-field:focus-within .filter-icon {
		color: var(--color-accent-primary);
	}

	.filter-input {
		color: var(--color-text-primary);
		font: inherit;
		font-size: 0.92rem;
		line-height: 1.4;
		outline: none;
	}

	.filter-input::placeholder {
		color: var(--color-text-muted);
		opacity: 1;
	}

	.filter-input::-webkit-search-cancel-button,
	.filter-input::-webkit-search-decoration {
		-webkit-appearance: none;
		appearance: none;
	}

	.filter-clear {
		width: 1.5rem;
		height: 1.5rem;
		padding: 0;
		border-radius: 50%;
		background-color: transparent;
		color: var(--color-text-muted);
		transition:
			color 0.18s ease,
			background-color 0.18s ease,
			transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.filter-clear:hover {
		color: var(--color-accent-primary);
		background-color: var(--color-accent-tint);
		transform: scale(1.08);
	}

	.filter-clear:active {
		transform: scale(0.92);
	}

	@media (prefers-reduced-motion: reduce) {
		.filter-field,
		.filter-icon,
		.filter-clear {
			transition: none;
		}

		.filter-clear:hover,
		.filter-clear:active {
			transform: none;
		}
	}
</style>
