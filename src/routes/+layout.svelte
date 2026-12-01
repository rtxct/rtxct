<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import type { LayoutProps } from './$types';

  import { onMount } from 'svelte';
  import { theme } from '#lib/theme.svelte.ts';

	let { children }: LayoutProps = $props();

  onMount(() => {
      theme.init();
  });
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

{@render children()}
