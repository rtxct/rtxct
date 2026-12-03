<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children?: Snippet;
		type?: 'button' | 'submit' | 'reset';
		variant?: 'default' | 'primary';
		disabled?: boolean;
		ariaLabel?: string;
		class?: string;
		onclick?: (event: MouseEvent) => void;
	}

	let {
		children,
		type = 'button',
		variant = 'default',
		disabled = false,
		ariaLabel,
		class: className = '',
		onclick
	}: Props = $props();
</script>

<button
	{type}
	class={`ui-btn d-inline-flex align-items-center justify-content-center ${className}`.trim()}
	class:primary={variant === 'primary'}
	{disabled}
	aria-label={ariaLabel}
	{onclick}
>
	{@render children?.()}
</button>

<style>
	.ui-btn {
		min-width: 8.5rem;
		padding: 0.55rem 1.35rem;
		border-radius: 0.75rem;
		border: 1px solid var(--color-border-subtle);
		background-color: var(--color-background-surface);
		color: var(--color-text-primary);
		font: inherit;
		font-size: 0.9rem;
		font-weight: 500;
		line-height: 1.3;
		white-space: nowrap;
		transition:
			color 0.2s ease,
			border-color 0.2s ease,
			background-color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.ui-btn:hover:not(:disabled) {
		color: var(--color-accent-primary);
		border-color: var(--color-accent-primary);
		background-color: var(--color-accent-tint);
		transform: scale(1.04);
	}

	.ui-btn:active:not(:disabled) {
		transform: scale(0.96);
	}

	.ui-btn:focus-visible {
		outline: 2px solid var(--color-accent-primary);
		outline-offset: 2px;
	}

	.ui-btn.primary {
		border-color: var(--color-accent-primary);
		background-color: var(--color-accent-primary);
		color: var(--color-text-on-accent);
	}

	.ui-btn.primary:hover:not(:disabled) {
		border-color: var(--color-accent-hover);
		background-color: var(--color-accent-hover);
		color: var(--color-text-on-accent);
	}

	.ui-btn:disabled {
		opacity: 0.55;
	}

	@media (prefers-reduced-motion: reduce) {
		.ui-btn {
			transition: none;
		}

		.ui-btn:hover:not(:disabled),
		.ui-btn:active:not(:disabled) {
			transform: none;
		}
	}
</style>
