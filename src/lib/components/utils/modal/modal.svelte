<script lang="ts">
	import { fade, scale } from 'svelte/transition';
	import closeIcon from '#lib/assets/close.svg';
	import { i18n } from '#lib/i18n.svelte.ts';
	import Button from '../button/button.svelte';
	import { getModalTransitionDuration, type ModalProps } from './__logic/modal-types.ts';
	import './__styles/modal.css';

	let { open, title, message, secondary, primary, callback, onClose }: ModalProps = $props();

	const primaryLabel = $derived(primary ?? i18n.t.modal.ok);
	const secondaryLabel = $derived(secondary ?? i18n.t.modal.cancel);

	function handleConfirm(): void {
		onClose();
		callback();
	}

	function handleBackdropClick(event: MouseEvent): void {
		if (event.target === event.currentTarget) {
			onClose();
		}
	}

	function handleWindowKeydown(event: KeyboardEvent): void {
		if (open && event.key === 'Escape') {
			onClose();
		}
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} />

{#if open}
	<div
		class="ui-modal-backdrop"
		role="presentation"
		onclick={handleBackdropClick}
		transition:fade={{ duration: getModalTransitionDuration(160) }}
	>
		<div
			class="modal-dialog modal-dialog-centered ui-modal-dialog"
			role="dialog"
			aria-modal="true"
			aria-labelledby={title ? 'ui-modal-title' : undefined}
			transition:scale={{ start: 0.96, duration: getModalTransitionDuration(180) }}
		>
			<div class="modal-content ui-modal-content">
				<div class="ui-modal-header">
					{#if title}
						<h2 class="ui-modal-title m-0" id="ui-modal-title">{title}</h2>
					{/if}
					<button
						type="button"
						class="ui-modal-close"
						onclick={onClose}
						aria-label={i18n.t.modal.close}
					>
						<span
							class="ui-modal-close-icon"
							style:--icon-url={`url("${closeIcon}")`}
							aria-hidden="true"
						></span>
					</button>
				</div>

				<div class="ui-modal-body">
					<p class="ui-modal-message m-0">{message}</p>
				</div>

				<div class="ui-modal-footer">
					<Button type="button" onclick={onClose}>{secondaryLabel}</Button>
					<Button type="button" variant="primary" onclick={handleConfirm}>{primaryLabel}</Button>
				</div>
			</div>
		</div>
	</div>
{/if}
