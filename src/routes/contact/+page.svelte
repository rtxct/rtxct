<script lang="ts">
	import { i18n } from '#lib/i18n.svelte.ts';
	import Form from './form.svelte';
	import Socials from './socials.svelte';
</script>

<main class="contact-page d-flex flex-column align-items-center justify-content-center px-3 px-md-4">
	<section class="contact-grid w-100" aria-label={i18n.t.contact.aria.section}>
		<div class="contact-panel">
			<Socials />
		</div>

		<div class="contact-panel">
			<Form />
		</div>
	</section>
</main>

<style>
	.contact-page {
		flex: 1;
		padding-top: 1.5rem;
		padding-bottom: 2.5rem;
		overflow-x: clip;
	}

	.contact-grid {
		display: grid;
		grid-template-columns: minmax(0, 22rem) minmax(0, 26rem);
		gap: 4rem;
		align-items: stretch;
		justify-content: center;
	}

	.contact-panel {
		min-width: 0;
	}

	@media (max-width: 991.98px) {
		.contact-grid {
			grid-template-columns: minmax(0, 19rem) minmax(0, 22rem);
			gap: 2.25rem;
		}
	}

	@media (max-width: 767.98px) {
		.contact-page {
			padding-top: 1.25rem;
			padding-bottom: 2rem;
		}

		.contact-grid {
			grid-template-columns: 1fr;
			max-width: 24rem;
			gap: 2rem;
		}
	}
</style>
