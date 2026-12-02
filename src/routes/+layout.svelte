<script lang="ts">
	import 'bootstrap/dist/css/bootstrap.min.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	import { onMount } from 'svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { theme } from '#lib/theme.svelte.ts';

	import Cursor from '#lib/components/cursor.svelte';
	import Effect from '#lib/components/effect.svelte';
	import Footer from '#lib/components/footer/footer.svelte';
	import Navbar from '#lib/components/header/navbar.svelte';

	onMount(() => {
		theme.init();
		i18n.init();
	});

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Effect />
<Cursor />

<div class="app-shell d-flex flex-column">
	<Navbar />
	<div class="app-content d-flex flex-column flex-grow-1">
		{@render children()}
	</div>
	<Footer />
</div>

<style>
	.app-shell {
		min-height: 100dvh;
	}
</style>
