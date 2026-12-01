import darkTheme from './themes/dark.theme.json';
import lightTheme from './themes/light.theme.json';

type ThemeMode = 'dark' | 'light';

const themes = {
    dark: darkTheme,
    light: lightTheme
};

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
