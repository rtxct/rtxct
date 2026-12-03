<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { DIFF_BAR_TONES } from './__logic/project-6-data.ts';
	import './__styles/project-6-preview.css';

	const project = $derived(i18n.t.projects.items.project6);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
>
	{#snippet preview()}
		<div class="p6-diff-bars">
			{#each DIFF_BAR_TONES as tone (tone)}
				<span class={`p6-diff-line p6-diff-${tone}`}></span>
			{/each}
		</div>
	{/snippet}
</Project>
