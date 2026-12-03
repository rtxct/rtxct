<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { TOKEN_SWATCHES } from './__logic/project-2-data.ts';
	import './__styles/project-2-preview.css';

	const project = $derived(i18n.t.projects.items.project2);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
>
	{#snippet preview()}
		<div class="p2-swatches">
			{#each TOKEN_SWATCHES as swatch (swatch)}
				<span class={`p2-swatch p2-swatch-${swatch}`}></span>
			{/each}
		</div>
	{/snippet}
</Project>
