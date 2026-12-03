import project8Cursor from '#lib/assets/project-8-cursor.svg';
import project8Trail from '#lib/assets/project-8-trail.svg';

export interface Project8Layer {
	id: 'trail' | 'cursor';
	tone: 'trail' | 'cursor';
	url: string;
}

export const PROJECT_8_LAYERS: readonly Project8Layer[] = [
	{ id: 'trail', tone: 'trail', url: project8Trail },
	{ id: 'cursor', tone: 'cursor', url: project8Cursor }
];
