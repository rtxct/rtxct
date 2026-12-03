import { i18n } from '#lib/i18n.svelte.ts';
import { theme } from '#lib/theme.svelte.ts';

export function initializeApp(): void {
	theme.init();
	i18n.init();
}
