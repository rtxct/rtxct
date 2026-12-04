<script lang="ts">
	import { i18n } from '#lib/i18n.svelte.ts';
	import { theme } from '#lib/theme.svelte.ts';
	import { PROFILE_IMAGES, resolveProfileVariant } from './__logic/profile-image.ts';
	import './__styles/contact-profile.css';

	const activeVariant = $derived(resolveProfileVariant(theme.mode));
</script>

<div class="contact-profile">
	{#each PROFILE_IMAGES as entry (entry.variant)}
		<img
			src={entry.src}
			alt={entry.variant === activeVariant ? i18n.t.contact.aria.profilePicture : ''}
			aria-hidden={entry.variant !== activeVariant ? 'true' : undefined}
			class="contact-profile-image"
			class:is-active={entry.variant === activeVariant}
			decoding="async"
		/>
	{/each}
</div>
