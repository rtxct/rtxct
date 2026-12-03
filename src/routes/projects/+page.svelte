<script lang="ts">
	import Filter from '#lib/components/utils/filter/filter.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { filterProjects } from './__logic/projects-filter.ts';
	import { projectEntries } from './__logic/projects-registry.ts';
	import './__styles/projects-layout.css';
	import './__styles/projects-empty.css';

	let query = $state('');

	const filteredProjects = $derived(filterProjects(projectEntries, i18n.t.projects.items, query));
</script>

<main class="projects-page d-flex flex-column align-items-center px-3 px-md-4">
	<div class="filter-wrap w-100">
		<Filter
			bind:value={query}
			placeholder={i18n.t.projects.filterPlaceholder}
			ariaLabel={i18n.t.projects.filterAriaLabel}
			clearAriaLabel={i18n.t.projects.clearFilter}
		/>
	</div>

	<section class="projects-section w-100" aria-label={i18n.t.projects.sectionAriaLabel}>
		{#if filteredProjects.length > 0}
			<div class="projects-grid">
				{#each filteredProjects as entry (entry.id)}
					<div class="project-slot">
						<entry.component />
					</div>
				{/each}
			</div>
		{:else}
			<div class="empty-state d-flex flex-column align-items-center gap-3 text-center">
				<p class="empty-copy m-0">{i18n.t.projects.empty}</p>
				<button type="button" class="empty-reset" onclick={() => (query = '')}>
					{i18n.t.projects.clearFilter}
				</button>
			</div>
		{/if}
	</section>
</main>
