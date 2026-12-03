<script lang="ts">
	import { onMount, type Snippet } from 'svelte';
	import {
		getInitialIntroPhase,
		scheduleIntroSequence,
		type IntroPhase
	} from './logic/item-intro.ts';
	import './styles/item-frame.css';
	import './styles/item-compact.css';
	import './styles/item-animations.css';

	interface Props {
		children?: Snippet;
		class?: string;
		contentClass?: string;
		compact?: boolean;
	}

	let { children, class: className = '', contentClass = '', compact = false }: Props = $props();

	let introPhase = $state<IntroPhase>(getInitialIntroPhase());

	onMount(() => {
		if (introPhase !== 'waiting') return;

		return scheduleIntroSequence(
			() => {
				introPhase = 'entering';
			},
			() => {
				introPhase = 'done';
			}
		);
	});
</script>

<div
	class={`body-item ${className}`.trim()}
	class:compact
	class:intro-waiting={introPhase === 'waiting'}
	class:intro-entering={introPhase === 'entering'}
>
	<div class={`body-item-content ${contentClass}`.trim()}>
		{@render children?.()}
	</div>
</div>
