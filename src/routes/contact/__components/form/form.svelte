<script lang="ts">
	import Button from '#lib/components/utils/button/button.svelte';
	import Input from '#lib/components/utils/input/input.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { createInitialContactForm, handleContactSubmit } from './__logic/contact-form.ts';
	import './__styles/contact-form.css';

	const formState = $state(createInitialContactForm());
	const labels = $derived(i18n.t.contact.form);
</script>

<form
	class="contact-form d-flex flex-column justify-content-center gap-3"
	aria-label={i18n.t.contact.aria.form}
	onsubmit={handleContactSubmit}
>
	<Input
		id="contact-name"
		kind="input"
		inputType="text"
		labelAlign="right"
		label={labels.nameLabel}
		placeholder={labels.namePlaceholder}
		bind:value={formState.name}
	/>

	<Input
		id="contact-info"
		kind="input"
		inputType="text"
		labelAlign="right"
		label={labels.contactLabel}
		placeholder={labels.contactPlaceholder}
		bind:value={formState.contact}
	/>

	<Input
		id="contact-message"
		kind="message"
		rows={4}
		labelAlign="right"
		label={labels.messageLabel}
		placeholder={labels.messagePlaceholder}
		bind:value={formState.message}
	/>

	<div class="contact-form-actions d-flex justify-content-center">
		<Button type="submit" variant="primary">{labels.submit}</Button>
	</div>
</form>
