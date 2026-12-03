<script lang="ts">
	import type { Component } from 'svelte';
	import Filter from '#lib/components/utils/filter.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import Project1 from './project-1.svelte';
	import Project2 from './project-2.svelte';
	import Project3 from './project-3.svelte';
	import Project4 from './project-4.svelte';
	import Project5 from './project-5.svelte';
	import Project6 from './project-6.svelte';
	import Project7 from './project-7.svelte';
	import Project8 from './project-8.svelte';
	import Project9 from './project-9.svelte';

	type ProjectId = keyof typeof i18n.t.projects.items;

	interface ProjectEntry {
		id: ProjectId;
		component: Component;
	}

	const projectEntries: ProjectEntry[] = [
		{ id: 'project1', component: Project1 },
		{ id: 'project2', component: Project2 },
		{ id: 'project3', component: Project3 },
		{ id: 'project4', component: Project4 },
		{ id: 'project5', component: Project5 },
		{ id: 'project6', component: Project6 },
		{ id: 'project7', component: Project7 },
		{ id: 'project8', component: Project8 },
		{ id: 'project9', component: Project9 }
	];

	let query = $state('');

	function normalizeText(value: string): string {
		return value
			.normalize('NFD')
			.replace(/[\u0300-\u036f]/g, '')
			.toLowerCase();
	}

	const filteredProjects = $derived.by(() => {
		const needle = normalizeText(query.trim());
		if (!needle) return projectEntries;

		return projectEntries.filter((entry) => {
			const item = i18n.t.projects.items[entry.id];
			const haystack = normalizeText(
				[item.title, item.category, item.description, ...item.tags].join(' ')
			);
			return haystack.includes(needle);
		});
	});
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

	<section
		class="projects-section w-100"
		aria-label={i18n.t.projects.sectionAriaLabel}
	>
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

<style>
	.projects-page {
		flex: 1;
		padding-top: 1.75rem;
		padding-bottom: 3rem;
		gap: 2.25rem;
		overflow-x: clip;
	}

	.filter-wrap {
		max-width: 36rem;
	}

	.projects-section {
		max-width: 72rem;
	}

	.projects-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 2rem;
	}

	.project-slot {
		min-width: 0;
	}

	.empty-state {
		padding: 3rem 1rem;
	}

	.empty-copy {
		color: var(--color-text-secondary);
		font-size: 0.95rem;
	}

	.empty-reset {
		padding: 0.4rem 0.95rem;
		border-radius: 999px;
		border: 1px solid var(--color-border-subtle);
		background-color: var(--color-background-surface);
		color: var(--color-text-secondary);
		font: inherit;
		font-size: 0.82rem;
		transition:
			color 0.2s ease,
			border-color 0.2s ease,
			background-color 0.2s ease,
			transform 0.16s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.empty-reset:hover {
		color: var(--color-accent-primary);
		border-color: var(--color-accent-primary);
		background-color: var(--color-accent-tint);
		transform: scale(1.05);
	}

	.empty-reset:active {
		transform: scale(0.95);
	}

	@media (max-width: 991.98px) {
		.projects-grid {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			gap: 1.5rem;
		}
	}

	@media (max-width: 767.98px) {
		.projects-page {
			padding-top: 1.25rem;
			padding-bottom: 2.25rem;
			gap: 1.5rem;
		}

		.projects-section {
			max-width: 24rem;
		}

		.projects-grid {
			grid-template-columns: 1fr;
			gap: 1.25rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.empty-reset {
			transition: none;
		}

		.empty-reset:hover,
		.empty-reset:active {
			transform: none;
		}
	}
</style>
