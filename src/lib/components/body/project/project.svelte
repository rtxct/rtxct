<script lang="ts">
	import type { Snippet } from 'svelte';
	import Item from '#lib/components/body/item/item.svelte';
	import type { ProjectRuleTone } from './__logic/project-types.ts';
	import './__styles/project-card.css';
	import './__styles/project-preview.css';
	import './__styles/project-content.css';

	interface Props {
		title: string;
		category: string;
		description: string;
		tags: readonly string[];
		preview?: Snippet;
		titleAccessory?: Snippet;
		showRule?: boolean;
		ruleTone?: ProjectRuleTone;
	}

	let {
		title,
		category,
		description,
		tags,
		preview,
		titleAccessory,
		showRule = false,
		ruleTone = 'accent'
	}: Props = $props();
</script>

<Item compact>
	<article class="project-card d-flex flex-column gap-3 h-100">
		{#if preview}
			<div
				class="project-preview-box d-flex align-items-center justify-content-center"
				aria-hidden="true"
			>
				{@render preview()}
			</div>
		{/if}

		<header class="d-flex flex-column gap-1">
			<span class="project-category">{category}</span>
			<h3 class="project-title d-flex align-items-center gap-1 m-0">
				<span>{title}</span>
				{#if titleAccessory}
					{@render titleAccessory()}
				{/if}
			</h3>
		</header>

		{#if showRule}
			<div class={`project-rule project-rule-${ruleTone}`} aria-hidden="true"></div>
		{/if}

		<p class="project-description m-0">{description}</p>

		<ul class="project-tags d-flex flex-wrap gap-1 list-unstyled m-0 mt-auto">
			{#each tags as tag (tag)}
				<li class="project-tag">{tag}</li>
			{/each}
		</ul>
	</article>
</Item>
