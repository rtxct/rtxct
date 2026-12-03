<script lang="ts">
	import { onMount } from 'svelte';
	import { slide } from 'svelte/transition';
	import Arrow from '#lib/components/utils/arrow/arrow.svelte';
	import { i18n } from '#lib/i18n.svelte.ts';
	import Logo from '../logo/logo.svelte';
	import NavLinks from '../nav-links/nav-links.svelte';
	import Selectors from '../selectors/selectors.svelte';
	import type { SelectorMenuKey } from '../selectors/__logic/selector-options.ts';
	import { resolveNextMenu } from './__logic/menu-state.ts';
	import { getDrawerDuration, isMobileSelectorMenu } from './__logic/mobile-drawer.ts';
	import { isNavbarScrolled } from './__logic/scroll-state.ts';
	import './__styles/header-shell.css';
	import './__styles/internals-button.css';
	import './__styles/mobile-drawer.css';

	let openMenu = $state<SelectorMenuKey | null>(null);
	let mobileMenuOpen = $state(false);
	let isScrolled = $state(false);

	function handleToggle(menu: SelectorMenuKey, next: boolean): void {
		openMenu = resolveNextMenu(openMenu, menu, next);
	}

	function toggleMobileMenu(): void {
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

	function handleScroll(): void {
		isScrolled = isNavbarScrolled();
	}

	onMount(handleScroll);

	function handleWindowKeydown(event: KeyboardEvent): void {
		if (mobileMenuOpen && openMenu === null && event.key === 'Escape') {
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

<header class="mobile-header w-100" class:scrolled={isScrolled}>
	<Logo centered onclick={closeMobileMenu} />

	{#if mobileMenuOpen}
		<div
			id="mobile-nav-drawer"
			class="mobile-drawer w-100 d-flex flex-column align-items-center"
			transition:slide={{ duration: getDrawerDuration() }}
		>
			<NavLinks variant="mobile" onNavigate={closeMobileMenu} />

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
</header>
