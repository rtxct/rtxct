<script lang="ts">
	import 'bootstrap/dist/css/bootstrap.min.css';
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

	import { onMount } from 'svelte';
	import { onNavigate } from '$app/navigation';
	import Cursor from '#lib/components/cursor/cursor.svelte';
	import Effect from '#lib/components/effect/effect.svelte';
	import Footer from '#lib/components/footer/footer.svelte';
	import Navbar from '#lib/components/header/navbar/navbar.svelte';
	import { initializeApp } from './logic/app-init.ts';
	import { createPageTransitionController } from './logic/page-transition.ts';
	import './styles/app-shell.css';
	import './styles/page-transition.css';

	let { children }: LayoutProps = $props();
	let contentEl = $state<HTMLDivElement>();

	const pageTransition = createPageTransitionController();

	onNavigate((navigation) => pageTransition.run(navigation, contentEl));

	onMount(() => {
		initializeApp();
		return () => pageTransition.reset(contentEl);
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<Effect />
<Cursor />

<div class="app-shell d-flex flex-column">
	<Navbar />
	<div
		class="app-content page-transition-stage d-flex flex-column flex-grow-1"
		bind:this={contentEl}
	>
		{@render children()}
	</div>
	<Footer />
</div>
