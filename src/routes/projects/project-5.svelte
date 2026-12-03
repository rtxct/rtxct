<script lang="ts">
	import Item from '#lib/components/body/item.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';

	const project = $derived(i18n.t.projects.items.project5);
</script>

<Item compact>
	<article class="project-card d-flex flex-column gap-3 h-100">
		<header class="d-flex flex-column gap-1">
			<span class="project-category">{project.category}</span>
			<h3 class="project-title d-flex align-items-center gap-1 m-0">
				<span>{project.title}</span>
				<span class="title-caret" aria-hidden="true"></span>
			</h3>
		</header>

		<div class="accent-rule" aria-hidden="true"></div>

		<p class="project-description m-0">{project.description}</p>

		<ul class="project-tags d-flex flex-wrap gap-1 list-unstyled m-0 mt-auto">
			{#each project.tags as tag (tag)}
				<li class="project-tag">{tag}</li>
			{/each}
		</ul>
	</article>
</Item>

<style>
	.project-card {
		padding: 1.1rem;
		border-radius: 0.85rem;
		background-color: var(--color-background-surface);
		border: 1px solid var(--color-border-subtle);
		transition:
			border-color 0.2s ease,
			background-color 0.25s ease;
	}

	.project-card:hover {
		border-color: var(--color-border-strong);
		background-color: var(--color-background-elevated);
	}

	.title-caret {
		display: inline-block;
		width: 2px;
		height: 1em;
		background-color: var(--color-accent-primary);
	}

	.accent-rule {
		width: 2.5rem;
		height: 2px;
		border-radius: 999px;
		background-color: var(--color-border-strong);
	}

	.project-category {
		color: var(--color-accent-emphasis);
		font-size: 0.72rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}

	.project-title {
		color: var(--color-text-primary);
		font-size: 1.02rem;
		font-weight: 600;
	}

	.project-description {
		color: var(--color-text-secondary);
		font-size: 0.84rem;
		line-height: 1.65;
	}

	.project-tag {
		padding: 0.15rem 0.5rem;
		border-radius: 999px;
		background-color: var(--color-accent-tint);
		color: var(--color-accent-primary);
		font-size: 0.72rem;
	}

	@media (prefers-reduced-motion: reduce) {
		.project-card {
			transition: none;
		}
	}
</style>
