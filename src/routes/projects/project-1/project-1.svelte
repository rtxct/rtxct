<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { CHART_NODES, CHART_POINTS } from './logic/project-1-data.ts';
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
		<svg viewBox="0 0 180 68" class="p1-svg" fill="none">
			<polyline
				points={CHART_POINTS}
				stroke="var(--color-accent-primary)"
				stroke-width="2"
				stroke-linecap="round"
				stroke-linejoin="round"
			/>
			<line x1="8" y1="56" x2="172" y2="56" stroke="var(--color-border-strong)" stroke-width="1" />
			{#each CHART_NODES as node (node.cx)}
				<circle cx={node.cx} cy={node.cy} r="3" fill="var(--color-accent-primary)" />
			{/each}
		</svg>
	{/snippet}
</Project>
