<script lang="ts">
	import { page } from '$app/state';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { getErrorArtworkUrl, resolveErrorVariant } from './__logic/error-page.ts';
	import './__styles/error-page.css';

	const variant = $derived(resolveErrorVariant(page.status));
	const artworkUrl = $derived(getErrorArtworkUrl(variant));
	const copy = $derived(variant === '404' ? i18n.t.error.notFound : i18n.t.error.serverError);
	const subtitle = $derived(variant === '500' ? i18n.t.error.serverError.subtitle : null);
</script>

<main class="error-page d-flex flex-column align-items-center justify-content-center px-3 px-md-4">
	<section
		class="error-content d-flex flex-column align-items-center text-center"
		aria-label={i18n.t.error.aria.section}
	>
		<header class="error-header d-flex flex-column align-items-center">
			<h1 class="error-title m-0">{copy.title}</h1>
			{#if subtitle}
				<p class="error-subtitle m-0">{subtitle}</p>
			{/if}
		</header>

		<span
			class="error-code-art"
			style:--error-art-url={`url("${artworkUrl}")`}
			role="img"
			aria-label={copy.codeLabel}
		></span>

		<p class="error-description m-0">{copy.description}</p>
	</section>
</main>
