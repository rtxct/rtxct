export const DOT_ROWS = [14, 34, 54] as const;
export const DOT_COLS = [20, 48, 76, 104, 132, 160] as const;

export function getDotRadius(cx: number, cy: number): number {
	if (cx === 104 && cy === 34) return 1.8;
	if (cx >= 76 && cx <= 132) return 4.2;
	return 2.6;
}

export function getDotColor(cx: number): string {
	return cx >= 76 && cx <= 132 ? 'var(--color-accent-primary)' : 'var(--color-text-muted)';
}
