<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { PROJECT_1_LAYERS } from './logic/project-1-data.ts';
	import './styles/project-1-preview.css';

	const project = $derived(i18n.t.projects.items.project1);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
>
	{#snippet preview()}
		<div class="p1-svg" aria-hidden="true">
			{#each PROJECT_1_LAYERS as layer (layer.id)}
				<span class={`p1-layer p1-layer-${layer.tone}`} style:--layer-url={`url("${layer.url}")`}
				></span>
			{/each}
		</div>
	{/snippet}
</Project>
