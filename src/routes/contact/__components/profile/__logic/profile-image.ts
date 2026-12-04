import profileBlack from '#lib/assets/profiles/profile-black.jpeg';
import profileSepia from '#lib/assets/profiles/profile-sepia.jpeg';
import profileWhite from '#lib/assets/profiles/profile-white.jpeg';
import type { ThemeMode } from '#lib/theme.svelte.ts';

export type ProfileVariant = 'sepia' | 'dark' | 'light';

export interface ProfileImageEntry {
	variant: ProfileVariant;
	src: string;
}

export const PROFILE_IMAGES: readonly ProfileImageEntry[] = [
	{ variant: 'sepia', src: profileSepia },
	{ variant: 'dark', src: profileBlack },
	{ variant: 'light', src: profileWhite }
];

export function resolveProfileVariant(mode: ThemeMode): ProfileVariant {
	if (mode === 'dark') return 'dark';
	if (mode === 'light') return 'light';
	return 'sepia';
}
