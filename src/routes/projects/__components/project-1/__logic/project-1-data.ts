import project1Axis from '#lib/assets/project-1-axis.svg';
import project1Chart from '#lib/assets/project-1-chart.svg';

export interface Project1Layer {
	id: 'axis' | 'accent';
	tone: 'axis' | 'accent';
	url: string;
}

export const PROJECT_1_LAYERS: readonly Project1Layer[] = [
	{ id: 'axis', tone: 'axis', url: project1Axis },
	{ id: 'accent', tone: 'accent', url: project1Chart }
];
