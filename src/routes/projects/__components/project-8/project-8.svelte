<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { PROJECT_8_LAYERS } from './__logic/project-8-data.ts';
	import './__styles/project-8-preview.css';

	const project = $derived(i18n.t.projects.items.project8);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
>
	{#snippet preview()}
		<div class="p8-svg" aria-hidden="true">
			{#each PROJECT_8_LAYERS as layer (layer.id)}
				<span class={`p8-layer p8-layer-${layer.tone}`} style:--layer-url={`url("${layer.url}")`}
				></span>
			{/each}
		</div>
	{/snippet}
</Project>
