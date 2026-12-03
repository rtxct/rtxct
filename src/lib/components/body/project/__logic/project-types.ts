export type ProjectRuleTone = 'accent' | 'emphasis' | 'border';

export interface ProjectCardData {
	title: string;
	category: string;
	description: string;
	tags: readonly string[];
}
