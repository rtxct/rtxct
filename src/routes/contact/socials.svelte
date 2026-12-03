<script lang="ts">
	import Item from '#lib/components/body/item.svelte';
	import Button from '#lib/components/utils/button.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';

	const social = $derived(i18n.t.contact.socials);
	const links = $derived([
		{ label: social.linkedinLabel, handle: social.linkedinHandle },
		{ label: social.githubLabel, handle: social.githubHandle }
	]);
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

<style>
	.socials-card {
		min-height: 22rem;
		padding: 1.75rem 1.5rem;
		gap: 2rem;
		border-radius: 0.95rem;
		background-color: var(--color-background-surface);
		border: 1px solid var(--color-border-subtle);
		transition:
			border-color 0.2s ease,
			background-color 0.25s ease;
	}

	.socials-card:hover {
		border-color: var(--color-border-strong);
	}

	.socials-heading,
	.direct-heading {
		color: var(--color-text-primary);
		font-size: 1rem;
		font-weight: 600;
	}

	.social-row {
		color: var(--color-text-secondary);
		font-size: 0.88rem;
		line-height: 1.5;
		word-break: break-word;
	}

	.social-label {
		color: var(--color-text-primary);
		font-weight: 500;
	}

	.social-handle {
		color: var(--color-text-secondary);
	}

	@media (max-width: 767.98px) {
		.socials-card {
			min-height: 18rem;
			padding: 1.5rem 1.25rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.socials-card {
			transition: none;
		}
	}
</style>
