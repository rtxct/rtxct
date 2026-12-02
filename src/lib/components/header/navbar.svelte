<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { slide } from 'svelte/transition';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import logo from '#lib/assets/logo.svg';
	import { i18n, type LocaleCode } from '#lib/i18n.svelte.ts';
	import { theme, type ThemeMode } from '#lib/theme.svelte.ts';
	import Selector, { type SelectorOption } from './selector.svelte';

	type NavRoute = '/' | '/projects' | '/contact';
	type MenuKey = 'theme' | 'locale' | 'mobile-theme' | 'mobile-locale';

	let openMenu = $state<MenuKey | null>(null);
	let mobileMenuOpen = $state(false);
	let isScrolled = $state(false);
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

	function handleToggle(menu: MenuKey, next: boolean): void {
		if (next) {
			openMenu = menu;
		} else if (openMenu === menu) {
			openMenu = null;
		}
	}

	function toggleMobileMenu(): void {
		mobileMenuOpen = !mobileMenuOpen;
		if (!mobileMenuOpen && (openMenu === 'mobile-theme' || openMenu === 'mobile-locale')) {
			openMenu = null;
		}
	}

	function closeMobileMenu(): void {
		mobileMenuOpen = false;
		if (openMenu === 'mobile-theme' || openMenu === 'mobile-locale') {
			openMenu = null;
		}
	}

	function getDrawerDuration(): number {
		if (
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return 0;
		}
		return 260;
	}

	function handleScroll(): void {
		isScrolled = window.scrollY > 8;
	}

	onMount(handleScroll);

	function handleWindowKeydown(event: KeyboardEvent): void {
		if (mobileMenuOpen && openMenu === null && event.key === 'Escape') {
			closeMobileMenu();
		}
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} onscroll={handleScroll} />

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

<header class="site-header w-100" class:scrolled={isScrolled}>
	<a
		href={resolve('/')}
		class="logo d-inline-flex align-items-center text-decoration-none"
		aria-label={i18n.t.navbar.home}
	>
		<span class="logo-mark" style:--logo-url={`url("${logo}")`} aria-hidden="true"></span>
	</a>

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

<header class="mobile-header w-100" class:scrolled={isScrolled}>
	<a
		href={resolve('/')}
		class="logo mobile-logo d-inline-flex align-items-center text-decoration-none"
		onclick={closeMobileMenu}
		aria-label={i18n.t.navbar.home}
	>
		<span class="logo-mark" style:--logo-url={`url("${logo}")`} aria-hidden="true"></span>
	</a>

	{#if mobileMenuOpen}
		<div
			id="mobile-nav-drawer"
			class="mobile-drawer w-100 d-flex flex-column align-items-center"
			transition:slide={{ duration: getDrawerDuration() }}
		>
			<nav class="mobile-nav-links" aria-label={i18n.t.navbar.aria.mainNavigation}>
				<a
					href={resolve('/')}
					class="site-nav-link mobile-nav-link text-decoration-none"
					class:active={activeRoute === '/'}
					aria-current={activeRoute === '/' ? 'page' : undefined}
					onclick={closeMobileMenu}
				>
					{i18n.t.navbar.home}
				</a>
				<a
					href={resolve('/projects')}
					class="site-nav-link mobile-nav-link text-decoration-none"
					class:active={activeRoute === '/projects'}
					aria-current={activeRoute === '/projects' ? 'page' : undefined}
					onclick={closeMobileMenu}
				>
					{i18n.t.navbar.projects}
				</a>
				<a
					href={resolve('/contact')}
					class="site-nav-link mobile-nav-link mobile-nav-contact text-decoration-none"
					class:active={activeRoute === '/contact'}
					aria-current={activeRoute === '/contact' ? 'page' : undefined}
					onclick={closeMobileMenu}
				>
					{i18n.t.navbar.contact}
				</a>
			</nav>

			<div
				class="mobile-selectors d-flex align-items-center justify-content-center gap-3"
				data-theme-immediate
			>
				<Selector
					options={themeOptions}
					value={theme.mode}
					onSelect={(mode, origin) => theme.setMode(mode, origin)}
					open={openMenu === 'mobile-theme'}
					onToggle={(next) => handleToggle('mobile-theme', next)}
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
					open={openMenu === 'mobile-locale'}
					onToggle={(next) => handleToggle('mobile-locale', next)}
					ariaLabel={i18n.t.navbar.aria.selectLocale}
					title={i18n.t.navbar.aria.language}
				/>
			</div>
		</div>
	{/if}

	<button
		type="button"
		class="mobile-drawer-toggle border-0 bg-transparent d-inline-flex align-items-center justify-content-center"
		onclick={toggleMobileMenu}
		aria-expanded={mobileMenuOpen}
		aria-controls="mobile-nav-drawer"
		aria-label={mobileMenuOpen ? i18n.t.navbar.aria.closeMenu : i18n.t.navbar.aria.openMenu}
	>
		<svg
			class="drawer-chevron"
			class:open={mobileMenuOpen}
			width="20"
			height="20"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
			stroke-linecap="round"
			stroke-linejoin="round"
			aria-hidden="true"
		>
			<path class="chevron-line chevron-first" d="M7 7l5 5 5-5" />
			<path class="chevron-line chevron-second" d="M7 13l5 5 5-5" />
		</svg>
	</button>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 100;
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		padding: 1rem 2rem;
		color: var(--color-text-primary);
		background-color: transparent;
		transition: background-color 0.25s ease;
	}

	.mobile-header {
		position: sticky;
		top: 0;
		z-index: 100;
		display: none;
		color: var(--color-text-primary);
		background-color: transparent;
		transition: background-color 0.25s ease;
	}

	.site-header.scrolled,
	.mobile-header.scrolled {
		background-color: color-mix(in srgb, var(--color-background-base) 68%, transparent);
		backdrop-filter: blur(6px);
		-webkit-backdrop-filter: blur(6px);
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
		white-space: nowrap;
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

	.right-section {
		gap: 0.5rem;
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
		white-space: nowrap;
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

	.mobile-logo {
		justify-self: center;
	}

	.mobile-drawer {
		padding-top: 0.75rem;
		gap: 1rem;
	}

	.mobile-nav-links {
		display: grid;
		grid-template-columns: repeat(2, auto);
		justify-items: center;
		column-gap: 2.5rem;
		row-gap: 0.75rem;
	}

	.mobile-nav-contact {
		grid-column: 1 / -1;
	}

	.mobile-nav-link::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 2px;
		border-radius: 999px;
		background-color: var(--color-accent-primary);
		opacity: 0;
		transition: opacity 0.2s ease;
	}

	.mobile-nav-link.active::after {
		opacity: 1;
	}

	.mobile-drawer-toggle {
		padding: 0.45rem 0.9rem;
		color: var(--color-text-secondary);
		transition:
			color 0.2s ease,
			transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.mobile-drawer-toggle:hover {
		color: var(--color-accent-primary);
		transform: scale(1.1);
	}

	.mobile-drawer-toggle:active {
		transform: scale(0.92);
	}

	.drawer-chevron {
		transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
	}

	.drawer-chevron.open {
		transform: rotate(180deg);
	}

	.chevron-line {
		opacity: 0.15;
		animation: chevron-cascade 1.6s ease-in-out infinite;
	}

	.chevron-first {
		animation-delay: 0s;
	}

	.chevron-second {
		animation-delay: 0.35s;
	}

	@keyframes chevron-cascade {
		0%,
		100% {
			opacity: 0.15;
		}
		40% {
			opacity: 1;
		}
		75% {
			opacity: 0.15;
		}
	}

	@media (max-width: 991.98px) {
		.site-header {
			padding: 0.9rem 1.25rem;
			gap: 0.75rem;
		}
	}

	@media (max-width: 767.98px) {
		.site-header {
			display: none;
		}

		.mobile-header {
			display: flex;
			flex-direction: column;
			align-items: center;
			padding: 1.15rem 1rem 0.25rem;
			gap: 0.35rem;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.site-header,
		.mobile-header,
		.logo,
		.site-nav-link,
		.internals,
		.nav-indicator.ready,
		.mobile-nav-link::after,
		.mobile-drawer-toggle,
		.drawer-chevron {
			transition: none;
		}

		.chevron-line {
			animation: none;
			opacity: 1;
		}

		.logo:hover,
		.logo:active,
		.site-nav-link:hover,
		.site-nav-link:active,
		.internals:hover,
		.internals:active,
		.mobile-drawer-toggle:hover,
		.mobile-drawer-toggle:active {
			transform: none;
		}
	}
</style>
