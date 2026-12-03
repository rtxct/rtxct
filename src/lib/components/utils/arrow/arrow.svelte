<script lang="ts">
	import chevronIcon from '#lib/assets/chevron.svg';
	import type { ArrowDirection } from './__logic/arrow-types.ts';
	import './__styles/arrow-direction.css';
	import './__styles/arrow-cascade.css';

	interface Props {
		direction: ArrowDirection;
		size?: number;
		animated?: boolean;
		class?: string;
	}

	let { direction, size = 24, animated = true, class: className = '' }: Props = $props();
</script>

<span
	class={`ui-arrow ui-arrow-${direction} ${className}`.trim()}
	class:ui-arrow-animated={animated}
	style:width={`${size}px`}
	style:height={`${size}px`}
	style:--arrow-url={`url("${chevronIcon}")`}
	aria-hidden="true"
>
	<span class="ui-arrow-line ui-arrow-first"></span>
	<span class="ui-arrow-line ui-arrow-second"></span>
</span>
