import project4DotsAccent from '#lib/assets/project-4-dots-accent.svg';
import project4DotsMuted from '#lib/assets/project-4-dots-muted.svg';

export interface Project4Layer {
	id: 'muted' | 'accent';
	tone: 'muted' | 'accent';
	url: string;
}

export const PROJECT_4_LAYERS: readonly Project4Layer[] = [
	{ id: 'muted', tone: 'muted', url: project4DotsMuted },
	{ id: 'accent', tone: 'accent', url: project4DotsAccent }
];
