<script lang="ts">
	import type { Snippet } from 'svelte';
	import { resolve } from '$app/paths';
	import githubIcon from '#lib/assets/github.svg';
	import Item from '#lib/components/body/item/item.svelte';
	import Arrow from '#lib/components/utils/arrow/arrow.svelte';
	import Modal from '#lib/components/utils/modal/modal.svelte';
	import type { SelectorOption } from '#lib/components/utils/selector/__logic/selector-types.ts';
	import Selector from '#lib/components/utils/selector/selector.svelte';
	import Toast from '#lib/components/utils/toast/toast.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import {
		buildProjectActionOptions,
		copyProjectRepositoryUrl,
		getProjectActionIconUrl,
		openProjectRepository,
		type ProjectAction
	} from './__logic/project-actions.ts';
	import './__styles/project-detail-layout.css';
	import './__styles/project-detail-actions.css';
	import './__styles/project-detail-content.css';

	interface Props {
		title: string;
		overview: string;
		details: string;
		githubUrl: string;
		media?: Snippet;
	}

	let { title, overview, details, githubUrl, media }: Props = $props();

	let followModalOpen = $state(false);
	let shareToastKey = $state(0);

	const actionOptions = $derived(buildProjectActionOptions(i18n.t.projects.detail.actions));

	async function handleActionSelect(action: ProjectAction): Promise<void> {
		if (action === 'share') {
			const copied = await copyProjectRepositoryUrl(githubUrl);
			if (copied) {
				shareToastKey += 1;
			}
			return;
		}
		followModalOpen = true;
	}

	function handleConfirmFollow(): void {
		openProjectRepository(githubUrl);
	}
</script>

<main class="project-detail-page d-flex flex-column align-items-center px-3 px-md-4">
	<article
		class="project-detail-container d-flex flex-column align-items-center gap-4"
		aria-label={i18n.t.projects.detail.aria.section}
	>
		<header class="project-detail-header w-100">
			<a
				href={resolve('/projects')}
				class="project-detail-back text-decoration-none"
				aria-label={i18n.t.projects.detail.aria.back}
			>
				<Arrow direction="left" size={48} />
			</a>

			<div
				class="project-detail-heading d-inline-flex align-items-center justify-content-center gap-3"
			>
				<h1 class="project-detail-title m-0">{title}</h1>

				<div class="project-detail-actions">
					<Selector
						showAllOptions
						options={actionOptions}
						onSelect={(action: ProjectAction) => {
							void handleActionSelect(action);
						}}
						ariaLabel={i18n.t.projects.detail.aria.actions}
						title={i18n.t.projects.detail.aria.github}
					>
						{#snippet trigger()}
							<span
								class="project-detail-action-icon project-detail-github-icon"
								style:--icon-url={`url("${githubIcon}")`}
								aria-hidden="true"
							></span>
						{/snippet}
						{#snippet option(item: SelectorOption<ProjectAction>)}
							<span
								class="project-detail-action-icon"
								style:--icon-url={`url("${getProjectActionIconUrl(item.value)}")`}
								aria-hidden="true"
							></span>
							<span>{item.label}</span>
						{/snippet}
					</Selector>
				</div>
			</div>
		</header>

		<div class="project-detail-text">
			<p class="m-0">{overview}</p>
		</div>

		<div class="project-detail-media-wrap">
			<Item>
				<div class="project-detail-media">
					{#if media}
						{@render media()}
					{/if}
				</div>
			</Item>
		</div>

		<div class="project-detail-text">
			<p class="m-0">{details}</p>
		</div>
	</article>
</main>

<Modal
	open={followModalOpen}
	title={i18n.t.projects.detail.followModal.title}
	message={i18n.t.projects.detail.followModal.message}
	primary={i18n.t.modal.ok}
	secondary={i18n.t.modal.cancel}
	callback={handleConfirmFollow}
	onClose={() => {
		followModalOpen = false;
	}}
/>

<Toast message={i18n.t.projects.detail.shareToast} toastKey={shareToastKey} />
