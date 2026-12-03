<script lang="ts">
	import { onMount } from 'svelte';
	import { goto, onNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { slide } from 'svelte/transition';
	import Arrow from '#lib/components/utils/arrow/arrow.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import Logo from '../logo/logo.svelte';
	import type { NavRoute } from '../nav-links/__logic/active-route.ts';
	import NavLinks from '../nav-links/nav-links.svelte';
	import Selectors from '../selectors/selectors.svelte';
	import type { SelectorMenuKey } from '../selectors/__logic/selector-options.ts';
	import { resolveNextMenu } from './__logic/menu-state.ts';
	import {
		getDrawerDuration,
		isMobileSelectorMenu,
		isPrimaryNavigationClick
	} from './__logic/mobile-drawer.ts';
	import { isNavbarScrolled } from './__logic/scroll-state.ts';
	import './__styles/header-shell.css';
	import './__styles/internals-button.css';
	import './__styles/mobile-drawer.css';

	let openMenu = $state<SelectorMenuKey | null>(null);
	let mobileMenuOpen = $state(false);
	let isScrolled = $state(false);

	let pendingRoute: NavRoute | null = null;
	let pendingNavToken = 0;
	let pendingNavTimer: number | undefined;
	let pendingNavFrame: number | undefined;

	function navigateToRoute(route: NavRoute): void {
		if (route === '/') {
			void goto(resolve('/'));
			return;
		}
		if (route === '/projects') {
			void goto(resolve('/projects'));
			return;
		}
		void goto(resolve('/contact'));
	}

	function cancelPendingNavigation(): void {
		pendingNavToken += 1;
		pendingRoute = null;
		if (pendingNavTimer !== undefined) {
			window.clearTimeout(pendingNavTimer);
			pendingNavTimer = undefined;
		}
		if (pendingNavFrame !== undefined) {
			window.cancelAnimationFrame(pendingNavFrame);
			pendingNavFrame = undefined;
		}
	}

	function flushPendingNavigation(token: number): void {
		if (token !== pendingNavToken || pendingRoute === null) return;

		const route = pendingRoute;
		pendingRoute = null;
		if (pendingNavTimer !== undefined) {
			window.clearTimeout(pendingNavTimer);
			pendingNavTimer = undefined;
		}

		pendingNavFrame = window.requestAnimationFrame(() => {
			if (token !== pendingNavToken) return;
			pendingNavFrame = undefined;
			navigateToRoute(route);
		});
	}

	function handleToggle(menu: SelectorMenuKey, next: boolean): void {
		openMenu = resolveNextMenu(openMenu, menu, next);
	}

	function toggleMobileMenu(): void {
		cancelPendingNavigation();
		mobileMenuOpen = !mobileMenuOpen;
		if (!mobileMenuOpen && isMobileSelectorMenu(openMenu)) {
			openMenu = null;
		}
	}

	function closeMobileMenu(): void {
		mobileMenuOpen = false;
		if (isMobileSelectorMenu(openMenu)) {
			openMenu = null;
		}
	}

	function handleDrawerOutroEnd(): void {
		if (pendingRoute !== null) {
			flushPendingNavigation(pendingNavToken);
		}
	}

	function handleMobileLinkClick(event: MouseEvent, route: NavRoute): void {
		if (!mobileMenuOpen || !isPrimaryNavigationClick(event)) return;

		event.preventDefault();

		if (page.url.pathname === route) {
			cancelPendingNavigation();
			closeMobileMenu();
			return;
		}

		cancelPendingNavigation();
		const token = ++pendingNavToken;
		pendingRoute = route;
		closeMobileMenu();

		pendingNavTimer = window.setTimeout(() => {
			flushPendingNavigation(token);
		}, getDrawerDuration() + 40);
	}

	function handleScroll(): void {
		isScrolled = isNavbarScrolled();
	}

	onNavigate(() => {
		cancelPendingNavigation();
		closeMobileMenu();
	});

	onMount(() => {
		handleScroll();
		return cancelPendingNavigation;
	});

	function handleWindowKeydown(event: KeyboardEvent): void {
		if (mobileMenuOpen && openMenu === null && event.key === 'Escape') {
			cancelPendingNavigation();
			closeMobileMenu();
		}
	}
</script>

<svelte:window onkeydown={handleWindowKeydown} onscroll={handleScroll} />

<header class="site-header w-100" class:scrolled={isScrolled}>
	<Logo />

	<NavLinks variant="desktop" />

	<div class="header-right d-flex align-items-center w-100">
		<Selectors scope="desktop" {openMenu} onToggle={handleToggle} />

		<button type="button" class="header-internals border-0 bg-transparent">
			{i18n.t.navbar.internals}
		</button>
	</div>
</header>

<header class="mobile-header w-100" class:scrolled={isScrolled} class:open={mobileMenuOpen}>
	<div class="mobile-header-bar w-100 d-flex flex-column align-items-center">
		<Logo centered onclick={(event: MouseEvent) => handleMobileLinkClick(event, '/')} />

		{#if mobileMenuOpen}
			<div
				id="mobile-nav-drawer"
				class="mobile-drawer w-100 d-flex flex-column align-items-center"
				transition:slide={{ duration: getDrawerDuration() }}
				onoutroend={handleDrawerOutroEnd}
			>
				<NavLinks variant="mobile" onNavigate={handleMobileLinkClick} />

				<Selectors scope="mobile" {openMenu} onToggle={handleToggle} />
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
			<Arrow direction={mobileMenuOpen ? 'up' : 'down'} size={20} />
		</button>
	</div>
</header>
