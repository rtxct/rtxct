import { TAU, type Particle } from './effect-grid.ts';
import type { EffectPalette } from './effect-palette.ts';

export interface PointerTracker {
	mouseX: number;
	mouseY: number;
	smoothMouseX: number;
	smoothMouseY: number;
	hasPointer: boolean;
	pointerActive: boolean;
	presence: number;
}

export interface RenderViewport {
	width: number;
	height: number;
	circleRadius: number;
}

export function renderParticleGrid(
	ctx: CanvasRenderingContext2D,
	particles: readonly Particle[],
	palette: EffectPalette,
	pointer: PointerTracker,
	viewport: RenderViewport,
	time: number
): void {
	if (!palette[0]) return;

	const { width, height, circleRadius } = viewport;
	ctx.clearRect(0, 0, width, height);

	for (const p of particles) {
		const x = p.homeX + Math.cos(time * p.freqX + p.phaseX) * p.wanderRadius;
		const y = p.homeY + Math.sin(time * p.freqY + p.phaseY) * p.wanderRadius;

		let sizeScale = 1;
		let alphaScale = 1;

		if (pointer.presence > 0.005) {
			const dx = x - pointer.smoothMouseX;
			const dy = y - pointer.smoothMouseY;
			const dist = Math.hypot(dx, dy);
			const normDist = dist / circleRadius;

			const innerT = Math.min(1, normDist / 1.05);
			const innerFalloff = innerT * innerT * (3 - 2 * innerT);
			const haloSigma = normDist <= 1.05 ? 0.22 : 0.55;
			const halo = Math.exp(-Math.pow((normDist - 1.05) / haloSigma, 2));

			const targetSize = 0.32 + 0.68 * innerFalloff + 0.78 * halo;
			const targetAlpha = 0.35 + 0.65 * innerFalloff + 0.28 * halo;

			sizeScale = 1 + (targetSize - 1) * pointer.presence;
			alphaScale = Math.min(1.35, 1 + (targetAlpha - 1) * pointer.presence);
		}

		const alpha = Math.min(1, p.baseAlpha * alphaScale);
		if (alpha <= 0.01) continue;

		const radius = Math.max(0.45, p.baseRadius * sizeScale);

		ctx.globalAlpha = alpha;
		ctx.fillStyle = palette[p.colorIndex];
		ctx.beginPath();
		ctx.arc(x, y, radius, 0, TAU);
		ctx.fill();
	}

	ctx.globalAlpha = 1;
}
