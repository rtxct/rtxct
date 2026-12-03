<script lang="ts">
	import Button from '#lib/components/utils/button.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';

	let name = $state('');
	let contact = $state('');
	let message = $state('');

	const labels = $derived(i18n.t.contact.form);

	function handleSubmit(event: SubmitEvent): void {
		event.preventDefault();
	}
</script>

<form
	class="contact-form d-flex flex-column justify-content-center gap-3 h-100"
	aria-label={i18n.t.contact.aria.form}
	onsubmit={handleSubmit}
>
	<div class="field-group d-flex flex-column gap-1">
		<label class="field-label" for="contact-name">{labels.nameLabel}</label>
		<input
			id="contact-name"
			type="text"
			class="field-control"
			bind:value={name}
			placeholder={labels.namePlaceholder}
		/>
	</div>

	<div class="field-group d-flex flex-column gap-1">
		<label class="field-label" for="contact-info">{labels.contactLabel}</label>
		<input
			id="contact-info"
			type="text"
			class="field-control"
			bind:value={contact}
			placeholder={labels.contactPlaceholder}
		/>
	</div>

	<div class="field-group d-flex flex-column gap-1">
		<label class="field-label" for="contact-message">{labels.messageLabel}</label>
		<textarea
			id="contact-message"
			rows={4}
			class="field-control field-textarea"
			bind:value={message}
			placeholder={labels.messagePlaceholder}
		></textarea>
	</div>

	<div class="form-actions d-flex justify-content-center pt-2">
		<Button type="submit" variant="primary">{labels.submit}</Button>
	</div>
</form>

<style>
	.field-label {
		color: var(--color-text-secondary);
		font-size: 0.85rem;
		font-weight: 500;
		text-align: right;
	}

	.field-control {
		width: 100%;
		padding: 0.65rem 0.9rem;
		border-radius: 0.85rem;
		border: 1px solid var(--color-border-subtle);
		background-color: var(--color-background-surface);
		color: var(--color-text-primary);
		font: inherit;
		font-size: 0.92rem;
		line-height: 1.45;
		outline: none;
		transition:
			border-color 0.2s ease,
			background-color 0.25s ease;
	}

	.field-control::placeholder {
		color: var(--color-text-muted);
		opacity: 1;
	}

	.field-control:focus {
		border-color: var(--color-accent-primary);
	}

	.field-textarea {
		resize: vertical;
		min-height: 6.5rem;
	}

	@media (max-width: 767.98px) {
		.field-label {
			text-align: left;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.field-control {
			transition: none;
		}
	}
</style>
