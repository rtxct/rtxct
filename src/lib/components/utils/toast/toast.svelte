<script lang="ts">
	import { fade } from 'svelte/transition';
	import {
		getToastFadeDuration,
		TOAST_DURATION_MS,
		type ToastEntry,
		type ToastProps
	} from './__logic/toast-types.ts';
	import './__styles/toast.css';

	let { message, toastKey, duration = TOAST_DURATION_MS }: ToastProps = $props();

	let toasts = $state<ToastEntry[]>([]);

	$effect(() => {
		if (toastKey <= 0) return;

		// Replacing the list fades the previous toast out while the new one fades in.
		toasts = [{ id: toastKey, message }];
		const timer = window.setTimeout(() => {
			toasts = [];
		}, duration);

		return () => window.clearTimeout(timer);
	});
</script>

<div class="ui-toast-region" aria-live="polite" aria-atomic="true">
	{#each toasts as toast (toast.id)}
		<div class="toast show ui-toast" role="status" transition:fade={{ duration: getToastFadeDuration() }}>
			<div class="toast-body ui-toast-body">{toast.message}</div>
		</div>
	{/each}
</div>
