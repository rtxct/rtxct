<script lang="ts">
	import Item from '#lib/components/body/item/item.svelte';
	import Button from '#lib/components/utils/button/button.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { buildSocialLinks } from './__logic/socials-links.ts';
	import './__styles/socials-card.css';
	import './__styles/socials-list.css';

	const social = $derived(i18n.t.contact.socials);
	const links = $derived(buildSocialLinks(social));
</script>

<Item compact>
	<section
		class="socials-card d-flex flex-column align-items-center text-center h-100"
		aria-label={i18n.t.contact.aria.socials}
	>
		<div class="socials-group d-flex flex-column align-items-center gap-3">
			<h2 class="socials-heading m-0">{social.title}</h2>

			<ul class="socials-list d-flex flex-column gap-3 list-unstyled m-0 p-0">
				{#each links as entry (entry.label)}
					<li class="social-row">
						<span class="social-label">{entry.label}:</span>
						<span class="social-handle">{entry.handle}</span>
					</li>
				{/each}
			</ul>
		</div>

		<div class="direct-group d-flex flex-column align-items-center gap-3 mt-auto">
			<h3 class="direct-heading m-0">{social.directTitle}</h3>
			<Button type="button">{social.whatsapp}</Button>
		</div>
	</section>
</Item>
