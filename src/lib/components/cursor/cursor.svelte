<script lang="ts">
	import { onMount } from 'svelte';
	import { startCursorAnimation } from './__logic/cursor-engine.ts';
	import './__styles/cursor-hiding.css';
	import './__styles/cursor-canvas.css';

	let pathD = $state('');
	let isHovering = $state(false);

	onMount(() =>
		startCursorAnimation({
			onPathUpdate: (d) => {
				pathD = d;
			},
			onHoverChange: (hovering) => {
				isHovering = hovering;
			}
		})
	);
</script>

<svg class="cursor-canvas" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
	<defs>
		<linearGradient id="bibata-ice-fill" x1="0%" y1="0%" x2="100%" y2="100%">
			<stop offset="0%" class="fill-start" />
			<stop offset="100%" class="fill-end" />
		</linearGradient>
		<linearGradient id="bibata-ice-hover" x1="0%" y1="0%" x2="100%" y2="100%">
			<stop offset="0%" class="hover-fill-start" />
			<stop offset="45%" class="hover-fill-start" />
			<stop offset="100%" class="hover-fill-end" />
		</linearGradient>
	</defs>

	{#if pathD}
		<path d={pathD} class="bibata-cursor" class:is-hovering={isHovering} />
	{/if}
</svg>
