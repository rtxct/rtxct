<script lang="ts">
	import Item from '#lib/components/body/item.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';

	const project = $derived(i18n.t.projects.items.project1);
</script>

<Item compact>
	<article class="project-card d-flex flex-column gap-3 h-100">
		<div class="preview-box d-flex align-items-center justify-content-center" aria-hidden="true">
			<svg viewBox="0 0 180 68" class="preview-svg" fill="none">
				<polyline
					points="8,50 34,42 56,46 80,22 104,34 128,16 150,26 172,12"
					stroke="var(--color-accent-primary)"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
				<line
					x1="8"
					y1="56"
					x2="172"
					y2="56"
					stroke="var(--color-border-strong)"
					stroke-width="1"
				/>
				<circle cx="80" cy="22" r="3" fill="var(--color-accent-primary)" />
				<circle cx="128" cy="16" r="3" fill="var(--color-accent-primary)" />
			</svg>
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

	.preview-svg {
		width: 100%;
		height: 100%;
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
