export type NavRoute = '/' | '/projects' | '/contact';

export function isRouteActive(currentPathname: string, targetPath: string): boolean {
	if (targetPath === '/') {
		return currentPathname === '/';
	}
	return currentPathname === targetPath || currentPathname.startsWith(`${targetPath}/`);
}

export function getActiveRoute(currentPathname: string): NavRoute | null {
	if (isRouteActive(currentPathname, '/')) return '/';
	if (isRouteActive(currentPathname, '/projects')) return '/projects';
	if (isRouteActive(currentPathname, '/contact')) return '/contact';
	return null;
}
