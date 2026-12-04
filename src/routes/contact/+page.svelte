<script lang="ts">
	import { i18n } from '#lib/i18n.svelte.ts';
	import Form from './__components/form/form.svelte';
	import Profile from './__components/profile/profile.svelte';
	import Socials from './__components/socials/socials.svelte';
	import './__styles/contact-layout.css';
</script>

<main
	class="contact-page d-flex flex-column align-items-center justify-content-center px-3 px-md-4"
>
	<section class="contact-grid w-100" aria-label={i18n.t.contact.aria.section}>
		<Profile />

		<div class="contact-panel">
			<Socials />
		</div>

		<div class="contact-panel">
			<Form />
		</div>
	</section>
</main>
