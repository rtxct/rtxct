export const TAU = Math.PI * 2;
export const GRID_SPACING = 76;

export interface Particle {
	homeX: number;
	homeY: number;
	wanderRadius: number;
	freqX: number;
	freqY: number;
	phaseX: number;
	phaseY: number;
	baseRadius: number;
	baseAlpha: number;
	colorIndex: 0 | 1 | 2;
}

export function pickColorIndex(): 0 | 1 | 2 {
	const roll = Math.random();
	if (roll < 0.48) return 0;
	if (roll < 0.8) return 1;
	return 2;
}

export function computeCircleRadius(width: number, height: number): number {
	return Math.min(170, Math.max(110, Math.min(width, height) * 0.17));
}

export function buildParticleGrid(width: number, height: number): Particle[] {
	const cols = Math.max(1, Math.floor(width / GRID_SPACING) + 1);
	const rows = Math.max(1, Math.floor(height / GRID_SPACING) + 1);
	const startX = (width - (cols - 1) * GRID_SPACING) / 2;
	const startY = (height - (rows - 1) * GRID_SPACING) / 2;

	const particles: Particle[] = [];
	for (let row = 0; row < rows; row++) {
		for (let col = 0; col < cols; col++) {
			particles.push({
				homeX: startX + col * GRID_SPACING,
				homeY: startY + row * GRID_SPACING,
				wanderRadius: 4 + Math.random() * 6,
				freqX: 0.45 + Math.random() * 0.5,
				freqY: 0.45 + Math.random() * 0.5,
				phaseX: Math.random() * TAU,
				phaseY: Math.random() * TAU,
				baseRadius: 1.3 + Math.random() * 0.7,
				baseAlpha: 0.28 + Math.random() * 0.26,
				colorIndex: pickColorIndex()
			});
		}
	}
	return particles;
}
