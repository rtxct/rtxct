<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { DOT_COLS, DOT_ROWS, getDotColor, getDotRadius } from './logic/project-4-data.ts';
	import './styles/project-4-preview.css';

	const project = $derived(i18n.t.projects.items.project4);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
>
	{#snippet preview()}
		<svg viewBox="0 0 180 68" class="p4-svg">
			{#each DOT_ROWS as cy (cy)}
				{#each DOT_COLS as cx (cx)}
					<circle {cx} {cy} r={getDotRadius(cx, cy)} fill={getDotColor(cx)} />
				{/each}
			{/each}
		</svg>
	{/snippet}
</Project>
