<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { PROJECT_4_LAYERS } from './__logic/project-4-data.ts';
	import './__styles/project-4-preview.css';

	const project = $derived(i18n.t.projects.items.project4);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
>
	{#snippet preview()}
		<div class="p4-svg" aria-hidden="true">
			{#each PROJECT_4_LAYERS as layer (layer.id)}
				<span class={`p4-layer p4-layer-${layer.tone}`} style:--layer-url={`url("${layer.url}")`}
				></span>
			{/each}
		</div>
	{/snippet}
</Project>
