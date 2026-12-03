<script lang="ts">
	import { i18n } from '#lib/i18n.svelte.ts';
	import { getCurrentYear } from './__logic/footer-year.ts';
	import './__styles/footer-layout.css';
	import './__styles/footer-internals.css';
	import './__styles/footer-copy.css';

	const year = getCurrentYear();
</script>

<footer
	class="site-footer w-100 d-flex flex-column align-items-center justify-content-center gap-2"
>
	<button type="button" class="footer-internals border-0 bg-transparent">
		{i18n.t.navbar.internals}
	</button>
	<p class="footer-copy m-0 text-center">
		&copy; {year}
		{i18n.t.footer.owner}. {i18n.t.footer.rights}
	</p>
</footer>
