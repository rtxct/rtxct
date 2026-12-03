<script lang="ts">
	import { tick } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { i18n } from '#lib/i18n.svelte.ts';
	import { getActiveRoute, type NavRoute } from './__logic/active-route.ts';
	import { measureIndicatorElement, observeIndicatorContainer } from './__logic/indicator.ts';
	import './__styles/nav-links.css';
	import './__styles/nav-indicator.css';
	import './__styles/mobile-nav-links.css';

	interface Props {
		variant?: 'desktop' | 'mobile';
		onNavigate?: (event: MouseEvent, route: NavRoute) => void;
	}

	let { variant = 'desktop', onNavigate }: Props = $props();

	let navEl = $state<HTMLElement>();
	let homeEl = $state<HTMLAnchorElement>();
	let projectsEl = $state<HTMLAnchorElement>();
	let contactEl = $state<HTMLAnchorElement>();

	let indicatorLeft = $state(0);
	let indicatorWidth = $state(0);
	let indicatorReady = $state(false);

	const activeRoute = $derived(getActiveRoute(page.url.pathname));

	function getActiveElement(route: NavRoute | null): HTMLAnchorElement | undefined {
		if (route === '/') return homeEl;
		if (route === '/projects') return projectsEl;
		if (route === '/contact') return contactEl;
		return undefined;
	}

	function syncIndicator(): void {
		const metrics = measureIndicatorElement(getActiveElement(activeRoute));
		indicatorLeft = metrics.left;
		indicatorWidth = metrics.width;
	}

	$effect(() => {
		if (variant !== 'desktop') return;
		const route = activeRoute;
		const label =
			route === '/'
				? i18n.t.navbar.home
				: route === '/projects'
					? i18n.t.navbar.projects
					: i18n.t.navbar.contact;
		let cancelled = false;

		void tick().then(() => {
			if (cancelled || !label) return;
			syncIndicator();
			if (!indicatorReady) {
				requestAnimationFrame(() => {
					if (!cancelled) {
						indicatorReady = true;
					}
				});
			}
		});

		return () => {
			cancelled = true;
		};
	});

	$effect(() => {
		if (variant !== 'desktop' || !navEl) return;
		return observeIndicatorContainer(navEl, syncIndicator);
	});
</script>

{#if variant === 'desktop'}
	<nav
		class="site-nav-links position-relative d-flex align-items-center gap-3 gap-lg-4"
		bind:this={navEl}
		aria-label={i18n.t.navbar.aria.mainNavigation}
	>
		<a
			bind:this={homeEl}
			href={resolve('/')}
			class="site-nav-link text-decoration-none"
			class:active={activeRoute === '/'}
			aria-current={activeRoute === '/' ? 'page' : undefined}
		>
			{i18n.t.navbar.home}
		</a>
		<a
			bind:this={projectsEl}
			href={resolve('/projects')}
			class="site-nav-link text-decoration-none"
			class:active={activeRoute === '/projects'}
			aria-current={activeRoute === '/projects' ? 'page' : undefined}
		>
			{i18n.t.navbar.projects}
		</a>
		<a
			bind:this={contactEl}
			href={resolve('/contact')}
			class="site-nav-link text-decoration-none"
			class:active={activeRoute === '/contact'}
			aria-current={activeRoute === '/contact' ? 'page' : undefined}
		>
			{i18n.t.navbar.contact}
		</a>

		<span
			class="nav-indicator"
			class:ready={indicatorReady}
			class:visible={indicatorWidth > 0}
			style:transform={`translateX(${indicatorLeft}px)`}
			style:width={`${indicatorWidth}px`}
			aria-hidden="true"
		></span>
	</nav>
{:else}
	<nav class="mobile-nav-links" aria-label={i18n.t.navbar.aria.mainNavigation}>
		<a
			href={resolve('/')}
			class="site-nav-link mobile-nav-link text-decoration-none"
			class:active={activeRoute === '/'}
			aria-current={activeRoute === '/' ? 'page' : undefined}
			onclick={(event) => onNavigate?.(event, '/')}
		>
			{i18n.t.navbar.home}
		</a>
		<a
			href={resolve('/projects')}
			class="site-nav-link mobile-nav-link text-decoration-none"
			class:active={activeRoute === '/projects'}
			aria-current={activeRoute === '/projects' ? 'page' : undefined}
			onclick={(event) => onNavigate?.(event, '/projects')}
		>
			{i18n.t.navbar.projects}
		</a>
		<a
			href={resolve('/contact')}
			class="site-nav-link mobile-nav-link mobile-nav-contact text-decoration-none"
			class:active={activeRoute === '/contact'}
			aria-current={activeRoute === '/contact' ? 'page' : undefined}
			onclick={(event) => onNavigate?.(event, '/contact')}
		>
			{i18n.t.navbar.contact}
		</a>
	</nav>
{/if}
