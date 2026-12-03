export function isNavbarScrolled(): boolean {
	if (typeof window === 'undefined') return false;
	return window.scrollY > 8;
}
