import type { ProjectCardData } from '#lib/components/body/project/__logic/project-types.ts';
import type { ProjectEntry, ProjectId } from './projects-registry.ts';

export function normalizeSearchText(value: string): string {
	return value
		.normalize('NFD')
		.replace(/[\u0300-\u036f]/g, '')
		.toLowerCase();
}

export function filterProjects(
	entries: readonly ProjectEntry[],
	items: Record<ProjectId, ProjectCardData>,
	query: string
): readonly ProjectEntry[] {
	const needle = normalizeSearchText(query.trim());
	if (!needle) return entries;

	return entries.filter((entry) => {
		const item = items[entry.id];
		const haystack = normalizeSearchText(
			[item.title, item.category, item.description, ...item.tags].join(' ')
		);
		return haystack.includes(needle);
	});
}
