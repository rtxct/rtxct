<script lang="ts">
	import { i18n } from '#lib/i18n.svelte.ts';

	const year = new Date().getFullYear();
</script>

<footer class="site-footer w-100 d-flex align-items-center justify-content-center">
	<p class="footer-copy m-0 text-center">
		&copy; {year} {i18n.t.footer.owner}. {i18n.t.footer.rights}
	</p>
</footer>

<style>
	.site-footer {
		padding: 1.25rem 2rem;
	}

	.footer-copy {
		color: var(--color-text-secondary);
		font-size: 0.8rem;
		letter-spacing: 0.02em;
		transition: color 0.3s ease;
	}

	@media (max-width: 768px) {
		.site-footer {
			padding: 1rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.footer-copy {
			transition: none;
		}
	}
</style>
