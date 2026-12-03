<script lang="ts">
	import Project from '#lib/components/body/project/project.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { PROJECT_7_RULE_TONE } from './__logic/project-7-config.ts';

	const project = $derived(i18n.t.projects.items.project7);
</script>

<Project
	title={project.title}
	category={project.category}
	description={project.description}
	tags={project.tags}
	showRule
	ruleTone={PROJECT_7_RULE_TONE}
/>
