type ThemeColorNode = string | { [key: string]: ThemeColorNode };

interface ThemeColors {
	background: {
		base: string;
		[key: string]: ThemeColorNode;
	};
	[group: string]: ThemeColorNode;
}

interface ThemeDefinition {
	mode: string;
	colors: ThemeColors;
}

export type ThemeMode = string;

export const DEFAULT_THEME_MODE: ThemeMode = 'sepia';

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

const themeModules = import.meta.glob<{ default: ThemeDefinition }>('./themes/*.theme.json', {
	eager: true
});

const themes: Record<string, ThemeDefinition> = {};
for (const mod of Object.values(themeModules)) {
	const definition = mod.default;
	if (definition && typeof definition.mode === 'string' && definition.mode.length > 0) {
		themes[definition.mode] = definition;
	}
}

const orderedModes: ThemeMode[] = Object.keys(themes).sort((a, b) => {
	if (a === DEFAULT_THEME_MODE) return -1;
	if (b === DEFAULT_THEME_MODE) return 1;
	return a.localeCompare(b);
});

export function isThemeMode(value: string | null | undefined): value is ThemeMode {
	return typeof value === 'string' && Object.prototype.hasOwnProperty.call(themes, value);
}

function resolveDefaultMode(): ThemeMode {
	return isThemeMode(DEFAULT_THEME_MODE)
		? DEFAULT_THEME_MODE
		: (orderedModes[0] ?? DEFAULT_THEME_MODE);
}

let mode = $state<ThemeMode>(resolveDefaultMode());
let activeTransition: ActiveThemeTransition | null = null;

function cancelActiveTransition() {
	if (!activeTransition) return;

	if (activeTransition.colorTimer !== undefined) {
		window.clearTimeout(activeTransition.colorTimer);
	}
	const targetTheme = themes[activeTransition.targetMode];
	if (targetTheme) {
		for (const el of activeTransition.immediateEls) {
			clearCssVars(targetTheme.colors, el);
		}
	}
	activeTransition.animation.cancel();
	activeTransition.waveEl.remove();
	activeTransition = null;
}

function applyCssVars(
	colors: Record<string, ThemeColorNode>,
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
			applyCssVars(value, varName, skipBaseBackground, target);
		} else {
			root.style.setProperty(varName, value);
		}
	}
}

function clearCssVars(
	colors: Record<string, ThemeColorNode>,
	target: HTMLElement,
	prefix = '--color'
) {
	for (const [key, value] of Object.entries(colors)) {
		const varName = `${prefix}-${key.replace(/([A-Z])/g, '-$1').toLowerCase()}`;

		if (typeof value === 'object' && value !== null) {
			clearCssVars(value, target, varName);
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
		if (!isThemeMode(value)) return;

		cancelActiveTransition();
		mode = value;

		applyCssVars(themes[value].colors);
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('theme', value);
		}
	},

	get modes(): ThemeMode[] {
		return [...orderedModes];
	},

	setMode(value: ThemeMode, origin?: ThemeTransitionOrigin): void {
		if (!isThemeMode(value) || value === mode) return;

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
		const fallbackBg = themes[mode]?.colors.background.base ?? themes[value].colors.background.base;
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

	init() {
		if (typeof window === 'undefined') return;

		const saved = localStorage.getItem('theme');
		this.mode = isThemeMode(saved) ? saved : resolveDefaultMode();
	}
};
