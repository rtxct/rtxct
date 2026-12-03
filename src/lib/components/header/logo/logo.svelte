<script lang="ts">
	import { resolve } from '$app/paths';
	import logo from '#lib/assets/logo.svg';
	import { i18n } from '#lib/i18n.svelte.ts';
	import type { LogoProps } from './__logic/logo-props.ts';
	import './__styles/logo-brand.css';

	let { centered = false, onclick }: LogoProps = $props();
</script>

<a
	href={resolve('/')}
	class="brand-logo d-inline-flex align-items-center text-decoration-none"
	class:brand-logo-centered={centered}
	{onclick}
	aria-label={i18n.t.navbar.home}
>
	<span class="brand-logo-mark" style:--logo-url={`url("${logo}")`} aria-hidden="true"></span>
</a>
