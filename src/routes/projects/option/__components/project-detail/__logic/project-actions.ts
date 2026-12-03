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
	copied: string;
	follow: string;
}

export function getProjectActionIconUrl(action: ProjectAction): string {
	return ACTION_ICONS[action];
}

export function buildProjectActionOptions(
	labels: ProjectActionLabels,
	copied: boolean
): SelectorOption<ProjectAction>[] {
	return [
		{ value: 'share', label: copied ? labels.copied : labels.share },
		{ value: 'follow', label: labels.follow }
	];
}

export async function executeProjectAction(
	action: ProjectAction,
	payload: { title: string; githubUrl: string }
): Promise<'copied' | 'shared' | 'followed' | 'noop'> {
	if (typeof window === 'undefined') return 'noop';

	if (action === 'follow') {
		window.open(payload.githubUrl, '_blank', 'noopener,noreferrer');
		return 'followed';
	}

	if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
		try {
			await navigator.share({
				title: payload.title,
				url: window.location.href
			});
			return 'shared';
		} catch (error) {
			if (error instanceof DOMException && error.name === 'AbortError') {
				return 'noop';
			}
		}
	}

	if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
		try {
			await navigator.clipboard.writeText(window.location.href);
			return 'copied';
		} catch {
			return 'noop';
		}
	}

	return 'noop';
}
