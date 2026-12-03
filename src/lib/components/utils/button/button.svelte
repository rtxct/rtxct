<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ButtonType, ButtonVariant } from './__logic/button-types.ts';
	import './__styles/button-base.css';
	import './__styles/button-variants.css';

	interface Props {
		children?: Snippet;
		type?: ButtonType;
		variant?: ButtonVariant;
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
