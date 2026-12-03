<script lang="ts">
	import type { InputFieldKind, InputHtmlType, InputLabelAlign } from './__logic/input-types.ts';
	import './__styles/input-label.css';
	import './__styles/input-control.css';

	interface Props {
		id: string;
		label: string;
		value?: string;
		kind?: InputFieldKind;
		inputType?: InputHtmlType;
		placeholder?: string;
		rows?: number;
		labelAlign?: InputLabelAlign;
		class?: string;
	}

	let {
		id,
		label,
		value = $bindable(''),
		kind = 'input',
		inputType = 'text',
		placeholder = '',
		rows = 4,
		labelAlign = 'left',
		class: className = ''
	}: Props = $props();
</script>

<div class={`ui-field-group d-flex flex-column gap-1 ${className}`.trim()}>
	<label class="ui-field-label" class:ui-field-label-right={labelAlign === 'right'} for={id}>
		{label}
	</label>

	{#if kind === 'message'}
		<textarea {id} {rows} class="ui-field-control ui-field-textarea" bind:value {placeholder}
		></textarea>
	{:else}
		<input {id} type={inputType} class="ui-field-control" bind:value {placeholder} />
	{/if}
</div>
