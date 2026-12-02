<script lang="ts">
	import { i18n } from '#lib/i18n.svelte.ts';

	const year = new Date().getFullYear();
</script>

<footer class="site-footer w-100 d-flex flex-column align-items-center justify-content-center gap-2">
	<button type="button" class="footer-internals border-0 bg-transparent">
		{i18n.t.navbar.internals}
	</button>
	<p class="footer-copy m-0 text-center">
		&copy; {year} {i18n.t.footer.owner}. {i18n.t.footer.rights}
	</p>
</footer>

<style>
	.site-footer {
		padding: 1.25rem 2rem;
	}

	.footer-internals {
		display: none;
		padding: 0.25rem 0.5rem;
		color: var(--color-text-secondary);
		font: inherit;
		font-size: 0.9rem;
		transition:
			color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.footer-internals:hover {
		color: var(--color-text-primary);
		transform: scale(1.06);
	}

	.footer-internals:active {
		transform: scale(0.95);
	}

	.footer-copy {
		color: var(--color-text-secondary);
		font-size: 0.8rem;
		letter-spacing: 0.02em;
		transition: color 0.3s ease;
	}

	@media (max-width: 767.98px) {
		.site-footer {
			padding: 0.85rem 1rem 1.15rem;
		}

		.footer-internals {
			display: inline-flex;
			align-items: center;
			justify-content: center;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.footer-internals,
		.footer-copy {
			transition: none;
		}

		.footer-internals:hover,
		.footer-internals:active {
			transform: none;
		}
	}
</style>
