import followIcon from '#lib/assets/follow.svg';
import shareIcon from '#lib/assets/share.svg';
import type { SelectorOption } from '#lib/components/utils/selector/__logic/selector-types.ts';

export type ProjectAction = 'share' | 'follow';

const ACTION_ICONS: Record<ProjectAction, string> = {
	share: shareIcon,
	follow: followIcon
};

export interface ProjectActionLabels {
	share: string;
	follow: string;
}

export function getProjectActionIconUrl(action: ProjectAction): string {
	return ACTION_ICONS[action];
}

export function buildProjectActionOptions(
	labels: ProjectActionLabels
): SelectorOption<ProjectAction>[] {
	return [
		{ value: 'share', label: labels.share },
		{ value: 'follow', label: labels.follow }
	];
}

export async function copyProjectRepositoryUrl(githubUrl: string): Promise<boolean> {
	if (typeof navigator === 'undefined' || !navigator.clipboard?.writeText) {
		return false;
	}

	try {
		await navigator.clipboard.writeText(githubUrl);
		return true;
	} catch {
		return false;
	}
}

export function openProjectRepository(githubUrl: string): void {
	if (typeof window === 'undefined') return;
	window.open(githubUrl, '_blank', 'noopener,noreferrer');
}
