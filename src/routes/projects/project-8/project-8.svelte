<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { CURSOR_POINTS, TRAIL_PATH } from './logic/project-8-data.ts';
	import './styles/project-8-preview.css';

	const project = $derived(i18n.t.projects.items.project8);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
>
	{#snippet preview()}
		<svg viewBox="0 0 180 68" class="p8-svg" fill="none">
			<path
				d={TRAIL_PATH}
				stroke="var(--color-border-strong)"
				stroke-width="1.5"
				stroke-dasharray="4 4"
			/>
			<polygon
				points={CURSOR_POINTS}
				fill="var(--color-accent-primary)"
				stroke="var(--color-background-base)"
				stroke-width="1.5"
				stroke-linejoin="round"
			/>
		</svg>
	{/snippet}
</Project>
