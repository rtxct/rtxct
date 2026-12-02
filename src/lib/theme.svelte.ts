import { tick } from 'svelte';
import darkTheme from './themes/dark.theme.json';
import lightTheme from './themes/light.theme.json';

const themes = {
	dark: darkTheme,
	light: lightTheme
};

export type ThemeMode = keyof typeof themes;

export interface ThemeTransitionOrigin {
	x: number;
	y: number;
}

let mode = $state<ThemeMode>('dark');

function applyCssVars(colors: Record<string, object> | string, prefix = '--color') {
	if (typeof document === 'undefined') return;

	const root = document.documentElement;

	for (const [key, value] of Object.entries(colors)) {
		const varName = `${prefix}-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;

		if (typeof value === 'object' && value !== null) {
			applyCssVars(value as Record<string, object>, varName);
		} else {
			root.style.setProperty(varName, String(value));
		}
	}
}

export const theme = {
	get mode() {
		return mode;
	},

	set mode(value: ThemeMode) {
		mode = value;

		applyCssVars(themes[value].colors);
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('theme', value);
		}
	},

	get modes(): ThemeMode[] {
		return Object.keys(themes) as ThemeMode[];
	},

	setMode(value: ThemeMode, origin?: ThemeTransitionOrigin): void {
		if (value === mode) return;

		if (
			typeof document === 'undefined' ||
			typeof window === 'undefined' ||
			window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
			typeof document.startViewTransition !== 'function'
		) {
			theme.mode = value;
			return;
		}

		const x = origin?.x ?? window.innerWidth / 2;
		const y = origin?.y ?? window.innerHeight / 2;
		const endRadius = Math.hypot(
			Math.max(x, window.innerWidth - x),
			Math.max(y, window.innerHeight - y)
		);

		void tick().then(() => {
			const root = document.documentElement;
			const cleanup = (): void => {
				delete root.dataset.themeTransitioning;
				root.style.removeProperty('--vt-x');
				root.style.removeProperty('--vt-y');
				root.style.removeProperty('--vt-end-radius');
			};

			root.style.setProperty('--vt-x', `${x}px`);
			root.style.setProperty('--vt-y', `${y}px`);
			root.style.setProperty('--vt-end-radius', `${endRadius}px`);
			root.dataset.themeTransitioning = 'true';

			try {
				const transition = document.startViewTransition(async () => {
					theme.mode = value;
					await tick();
				});

				void transition.finished.catch(() => {}).finally(cleanup);
			} catch {
				cleanup();
				theme.mode = value;
			}
		});
	},

	toggle() {
		this.mode = mode === 'dark' ? 'light' : 'dark';
	},

	init() {
		if (typeof window === 'undefined') return;

		const saved = localStorage.getItem('theme') as ThemeMode | null;
		const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

		this.mode = saved ?? (prefersDark ? 'dark' : 'light');
	}
};
