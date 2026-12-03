<script lang="ts">
	import { resolve } from '$app/paths';
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { PROJECT_1_LAYERS } from './__logic/project-1-data.ts';
	import './__styles/project-1-preview.css';

	const project = $derived(i18n.t.projects.items.project1);
</script>

<a
	href={resolve('/projects/option/project-1')}
	class="d-block h-100 text-decoration-none"
	aria-label={project.title}
>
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
</a>
