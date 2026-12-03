<script lang="ts">
	import type { ArrowDirection } from './logic/arrow-types.ts';
	import './styles/arrow-direction.css';
	import './styles/arrow-cascade.css';

	interface Props {
		direction: ArrowDirection;
		size?: number;
		animated?: boolean;
		class?: string;
	}

	let { direction, size = 24, animated = true, class: className = '' }: Props = $props();
</script>

<svg
	class={`ui-arrow ui-arrow-${direction} ${className}`.trim()}
	class:ui-arrow-animated={animated}
	width={size}
	height={size}
	viewBox="0 0 24 24"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
>
	<path class="ui-arrow-line ui-arrow-first" d="M 7 6 L 12 11 L 17 6" />
	<path class="ui-arrow-line ui-arrow-second" d="M 7 13 L 12 18 L 17 13" />
</svg>
