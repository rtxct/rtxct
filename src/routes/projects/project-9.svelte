<script lang="ts">
	import Item from '#lib/components/body/item.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';

	const project = $derived(i18n.t.projects.items.project9);
</script>

<Item compact>
	<article class="project-card d-flex flex-column gap-3 h-100">
		<div
			class="preview-box d-flex align-items-center justify-content-center gap-3"
			aria-hidden="true"
		>
			<span class="tree-node node-root"></span>
			<span class="tree-link"></span>
			<span class="tree-node node-leaf"></span>
			<span class="tree-node node-leaf"></span>
		</div>

		<header class="d-flex flex-column gap-1">
			<span class="project-category">{project.category}</span>
			<h3 class="project-title m-0">{project.title}</h3>
		</header>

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

	.preview-box {
		height: 4.5rem;
		padding: 0.5rem 0.75rem;
		border-radius: 0.55rem;
		background-color: var(--color-background-recessed);
		border: 1px solid var(--color-border-faint);
	}

	.tree-node {
		width: 0.75rem;
		height: 0.75rem;
		border-radius: 50%;
	}

	.node-root {
		background-color: var(--color-accent-primary);
	}

	.node-leaf {
		background-color: var(--color-text-secondary);
	}

	.tree-link {
		width: 2.25rem;
		height: 2px;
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
		line-height: 1.6;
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
