<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { PROJECT_5_RULE_TONE } from './__logic/project-5-config.ts';
	import './__styles/project-5-preview.css';

	const project = $derived(i18n.t.projects.items.project5);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
	showRule
	ruleTone={PROJECT_5_RULE_TONE}
>
	{#snippet titleAccessory()}
		<span class="p5-title-caret" aria-hidden="true"></span>
	{/snippet}
</Project>
