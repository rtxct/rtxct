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

interface ActiveThemeTransition {
	targetMode: ThemeMode;
	animation: Animation;
	waveEl: HTMLDivElement;
	colorTimer: number | undefined;
	immediateEls: HTMLElement[];
}

let mode = $state<ThemeMode>('dark');
let activeTransition: ActiveThemeTransition | null = null;

function cancelActiveTransition() {
	if (!activeTransition) return;

	if (activeTransition.colorTimer !== undefined) {
		window.clearTimeout(activeTransition.colorTimer);
	}
	for (const el of activeTransition.immediateEls) {
		clearCssVars(themes[activeTransition.targetMode].colors, el);
	}
	activeTransition.animation.cancel();
	activeTransition.waveEl.remove();
	activeTransition = null;
}

function applyCssVars(
	colors: Record<string, object> | string,
	prefix = '--color',
	skipBaseBackground = false,
	target?: HTMLElement
) {
	if (typeof document === 'undefined') return;

	const root = target ?? document.documentElement;

	for (const [key, value] of Object.entries(colors)) {
		if (skipBaseBackground && prefix === '--color-background' && key === 'base') {
			continue;
		}

		const varName = `${prefix}-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;

		if (typeof value === 'object' && value !== null) {
			applyCssVars(value as Record<string, object>, varName, skipBaseBackground, target);
		} else {
			root.style.setProperty(varName, String(value));
		}
	}
}

function clearCssVars(
	colors: Record<string, object> | string,
	target: HTMLElement,
	prefix = '--color'
) {
	for (const [key, value] of Object.entries(colors)) {
		const varName = `${prefix}-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;

		if (typeof value === 'object' && value !== null) {
			clearCssVars(value as Record<string, object>, target, varName);
		} else {
			target.style.removeProperty(varName);
		}
	}
}

export const theme = {
	get mode() {
		return mode;
	},

	set mode(value: ThemeMode) {
		cancelActiveTransition();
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
			typeof Element.prototype.animate !== 'function'
		) {
			theme.mode = value;
			return;
		}

		const root = document.documentElement;
		const fallbackBg = themes[mode].colors.background.base;
		const currentBaseBg =
			activeTransition !== null
				? root.style.getPropertyValue('--color-background-base') || fallbackBg
				: fallbackBg;

		cancelActiveTransition();

		const immediateEls = Array.from(
			document.querySelectorAll<HTMLElement>('[data-theme-immediate]')
		);

		const x = origin?.x ?? window.innerWidth / 2;
		const y = origin?.y ?? window.innerHeight / 2;
		const endRadius = Math.hypot(
			Math.max(x, window.innerWidth - x),
			Math.max(y, window.innerHeight - y)
		);

		root.style.setProperty('--color-background-base', currentBaseBg);
		mode = value;
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('theme', value);
		}

		for (const el of immediateEls) {
			applyCssVars(themes[value].colors, '--color', false, el);
		}

		const waveEl = document.createElement('div');
		waveEl.dataset.themeWave = 'true';
		waveEl.setAttribute('aria-hidden', 'true');
		waveEl.style.backgroundColor = themes[value].colors.background.base;
		waveEl.style.clipPath = `circle(0px at ${x}px ${y}px)`;
		document.body.appendChild(waveEl);

		const animation = waveEl.animate(
			[
				{ clipPath: `circle(0px at ${x}px ${y}px)` },
				{ clipPath: `circle(${endRadius}px at ${x}px ${y}px)` }
			],
			{
				duration: 900,
				easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
				fill: 'forwards'
			}
		);

		const transitionRecord: ActiveThemeTransition = {
			targetMode: value,
			animation,
			waveEl,
			colorTimer: undefined,
			immediateEls
		};

		transitionRecord.colorTimer = window.setTimeout(() => {
			if (activeTransition !== transitionRecord) return;
			applyCssVars(themes[value].colors, '--color', true);
		}, 200);

		activeTransition = transitionRecord;

		void animation.finished
			.catch(() => {})
			.finally(() => {
				if (activeTransition !== transitionRecord) return;
				if (transitionRecord.colorTimer !== undefined) {
					window.clearTimeout(transitionRecord.colorTimer);
				}
				applyCssVars(themes[value].colors);
				for (const el of transitionRecord.immediateEls) {
					clearCssVars(themes[value].colors, el);
				}
				waveEl.remove();
				activeTransition = null;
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
