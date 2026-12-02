<script lang="ts">
	import { tick } from 'svelte';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import logo from '#lib/assets/logo.svg';
	import { i18n, type LocaleCode } from '#lib/i18n.svelte.ts';
	import { theme, type ThemeMode } from '#lib/theme.svelte.ts';
	import Selector, { type SelectorOption } from './selector.svelte';

	type NavRoute = '/' | '/projects' | '/contact';

	let openMenu = $state<'theme' | 'locale' | null>(null);
	let navEl = $state<HTMLElement>();
	let homeEl = $state<HTMLAnchorElement>();
	let projectsEl = $state<HTMLAnchorElement>();
	let contactEl = $state<HTMLAnchorElement>();

	let indicatorLeft = $state(0);
	let indicatorWidth = $state(0);
	let indicatorReady = $state(false);

	const themeOptions: SelectorOption<ThemeMode>[] = $derived(
		theme.modes.map((mode) => ({
			value: mode,
			label: i18n.t.navbar.themes[mode]
		}))
	);

	const localeOptions: SelectorOption<LocaleCode>[] = $derived(
		i18n.locales.map((locale) => ({
			value: locale.code,
			label: locale.abbreviation
		}))
	);

	function isActive(pathname: string): boolean {
		if (pathname === '/') {
			return page.url.pathname === '/';
		}
		return page.url.pathname === pathname || page.url.pathname.startsWith(`${pathname}/`);
	}

	const activeRoute = $derived.by<NavRoute | null>(() => {
		if (isActive('/')) return '/';
		if (isActive('/projects')) return '/projects';
		if (isActive('/contact')) return '/contact';
		return null;
	});

	function getActiveElement(route: NavRoute | null): HTMLAnchorElement | undefined {
		if (route === '/') return homeEl;
		if (route === '/projects') return projectsEl;
		if (route === '/contact') return contactEl;
		return undefined;
	}

	function measureIndicator(el: HTMLAnchorElement | undefined): void {
		if (!el) {
			indicatorWidth = 0;
			return;
		}
		indicatorLeft = el.offsetLeft;
		indicatorWidth = el.offsetWidth;
	}

	$effect(() => {
		const el = getActiveElement(activeRoute);
		const label =
			activeRoute === '/'
				? i18n.t.navbar.home
				: activeRoute === '/projects'
					? i18n.t.navbar.projects
					: i18n.t.navbar.contact;
		let cancelled = false;

		void tick().then(() => {
			if (cancelled || !label) return;
			measureIndicator(el);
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
		const container = navEl;
		if (!container) return;

		let active = true;
		const update = (): void => {
			if (!active) return;
			measureIndicator(getActiveElement(activeRoute));
		};

		const observer = new ResizeObserver(update);
		observer.observe(container);

		if (typeof document !== 'undefined' && document.fonts) {
			void document.fonts.ready.then(update);
		}

		return () => {
			active = false;
			observer.disconnect();
		};
	});

	function handleToggle(menu: 'theme' | 'locale', next: boolean): void {
		if (next) {
			openMenu = menu;
		} else if (openMenu === menu) {
			openMenu = null;
		}
	}
</script>

{#snippet themeIcon(mode: ThemeMode, size: number)}
	{#if mode === 'dark'}
		<svg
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
			<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
		</svg>
	{:else}
		<svg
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
			<circle cx="12" cy="12" r="4" />
			<path
				d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"
			/>
		</svg>
	{/if}
{/snippet}

<header class="site-header w-100">
	<a
		href={resolve('/')}
		class="logo d-inline-flex align-items-center text-decoration-none"
		aria-label={i18n.t.navbar.home}
	>
		<span class="logo-mark" style:--logo-url={`url("${logo}")`} aria-hidden="true"></span>
	</a>

	<nav
		class="site-nav-links position-relative d-flex align-items-center gap-3 gap-md-4"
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

	<div class="right-section d-flex align-items-center w-100">
		<div class="d-flex align-items-center gap-2 mx-auto" data-theme-immediate>
			<Selector
				options={themeOptions}
				value={theme.mode}
				onSelect={(mode, origin) => theme.setMode(mode, origin)}
				open={openMenu === 'theme'}
				onToggle={(next) => handleToggle('theme', next)}
				ariaLabel={i18n.t.navbar.aria.selectTheme}
				title={i18n.t.navbar.aria.theme}
			>
				{#snippet trigger(selected)}
					{@render themeIcon(selected.value, 17)}
				{/snippet}
				{#snippet option(item)}
					{@render themeIcon(item.value, 15)}
					<span>{item.label}</span>
				{/snippet}
			</Selector>

			<Selector
				options={localeOptions}
				value={i18n.lang}
				onSelect={(code) => (i18n.lang = code)}
				open={openMenu === 'locale'}
				onToggle={(next) => handleToggle('locale', next)}
				ariaLabel={i18n.t.navbar.aria.selectLocale}
				title={i18n.t.navbar.aria.language}
			/>
		</div>

		<button type="button" class="internals border-0 bg-transparent">
			{i18n.t.navbar.internals}
		</button>
	</div>
</header>

<style>
	.site-header {
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		padding: 1rem 2rem;
		color: var(--color-text-primary);
	}

	.logo {
		justify-self: start;
		color: var(--color-text-primary);
		transition:
			color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.logo-mark {
		display: block;
		height: 2rem;
		aspect-ratio: 385 / 130;
		background-color: currentColor;
		-webkit-mask: var(--logo-url) no-repeat center / contain;
		mask: var(--logo-url) no-repeat center / contain;
	}

	.logo:hover {
		color: var(--color-accent-primary);
		transform: scale(1.06);
	}

	.logo:active {
		transform: scale(0.95);
	}

	.site-nav-link {
		position: relative;
		color: var(--color-text-secondary);
		font-size: 0.95rem;
		padding: 0.35rem 0;
		transition:
			color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.site-nav-link:hover,
	.site-nav-link.active {
		color: var(--color-text-primary);
	}

	.site-nav-link:hover {
		transform: scale(1.06);
	}

	.site-nav-link:active {
		transform: scale(0.95);
	}

	.nav-indicator {
		position: absolute;
		left: 0;
		bottom: 0;
		height: 2px;
		background-color: var(--color-accent-primary);
		border-radius: 999px;
		pointer-events: none;
		opacity: 0;
	}

	.nav-indicator.visible {
		opacity: 1;
	}

	.nav-indicator.ready {
		transition:
			transform 0.32s cubic-bezier(0.22, 1, 0.36, 1),
			width 0.32s cubic-bezier(0.22, 1, 0.36, 1),
			opacity 0.2s ease;
	}

	.internals {
		padding: 0.35rem 0;
		color: var(--color-text-secondary);
		font: inherit;
		font-size: 0.95rem;
		transition:
			color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.internals:hover {
		color: var(--color-text-primary);
		transform: scale(1.06);
	}

	.internals:active {
		transform: scale(0.95);
	}

	@media (max-width: 768px) {
		.site-header {
			padding: 0.85rem 1rem;
			gap: 0.75rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.logo,
		.site-nav-link,
		.internals,
		.nav-indicator.ready {
			transition: none;
		}

		.logo:hover,
		.logo:active,
		.site-nav-link:hover,
		.site-nav-link:active,
		.internals:hover,
		.internals:active {
			transform: none;
		}
	}
</style>
