import notFoundSvg from '#lib/assets/404.svg';
import serverErrorSvg from '#lib/assets/500.svg';

export type ErrorVariant = '404' | '500';

/**
 * Checks whether an HTTP status code falls in the 5xx server error range.
 */
export function isServerErrorStatus(status: number): boolean {
	return status >= 500 && status < 600;
}

/**
 * Maps an HTTP response status code to the corresponding error page variant.
 */
export function resolveErrorVariant(status: number): ErrorVariant {
	if (status === 404) {
		return '404';
	}
	if (isServerErrorStatus(status)) {
		return '500';
	}
	return '500';
}

/**
 * Returns the static SVG asset URL matching the resolved error page variant.
 */
export function getErrorArtworkUrl(variant: ErrorVariant): string {
	return variant === '404' ? notFoundSvg : serverErrorSvg;
}
