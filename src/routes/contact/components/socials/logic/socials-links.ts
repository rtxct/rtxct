export interface SocialLink {
	label: string;
	handle: string;
}

export interface SocialSource {
	linkedinLabel: string;
	linkedinHandle: string;
	githubLabel: string;
	githubHandle: string;
}

export function buildSocialLinks(social: SocialSource): SocialLink[] {
	return [
		{ label: social.linkedinLabel, handle: social.linkedinHandle },
		{ label: social.githubLabel, handle: social.githubHandle }
	];
}
