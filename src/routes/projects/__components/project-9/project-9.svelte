<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { TREE_LEAF_INDICES } from './__logic/project-9-data.ts';
	import './__styles/project-9-preview.css';

	const project = $derived(i18n.t.projects.items.project9);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
>
	{#snippet preview()}
		<div class="p9-tree">
			<span class="p9-node p9-node-root"></span>
			<span class="p9-link"></span>
			{#each TREE_LEAF_INDICES as idx (idx)}
				<span class="p9-node p9-node-leaf"></span>
			{/each}
		</div>
	{/snippet}
</Project>
