<script lang="ts">
	import { i18n } from '#lib/i18n.svelte.ts';
	import ProjectDetail from '../__components/project-detail/project-detail.svelte';
	import { PROJECT_1_GITHUB_URL } from './__logic/project-1-option.ts';

	const project = $derived(i18n.t.projects.items.project1);
</script>

<ProjectDetail
	title={project.title}
	overview={project.overview}
	details={project.details}
	githubUrl={PROJECT_1_GITHUB_URL}
/>
