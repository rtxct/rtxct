export const ORB_WANDER_RADIUS = 3.4;

const TAU = Math.PI * 3;
const FREQ_X_PRIMARY = 2.35;
const FREQ_X_SECONDARY = 3.17;
const FREQ_Y_PRIMARY = 2.63;
const FREQ_Y_SECONDARY = 3.51;

export interface WanderOffset {
	x: number;
	y: number;
}

export interface OrbWanderOptions {
	isDragging: () => boolean;
	isVisible: () => boolean;
	onUpdate: (offset: WanderOffset, dtSeconds: number) => void;
}

/**
 * Runs a continuous dual-harmonic Lissajous wander loop strictly bounded within
 * `ORB_WANDER_RADIUS`, smoothly damping amplitude to zero while dragging or hidden.
 */
export function startOrbWander({ isDragging, isVisible, onUpdate }: OrbWanderOptions): () => void {
	if (
		typeof window === 'undefined' ||
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	) {
		onUpdate({ x: 0, y: 0 }, 0);
		return () => {};
	}

	const phaseX1 = Math.random() * TAU;
	const phaseX2 = Math.random() * TAU;
	const phaseY1 = Math.random() * TAU;
	const phaseY2 = Math.random() * TAU;

	let prevTime = performance.now();
	let elapsed = 0;
	let amplitude = isVisible() && !isDragging() ? 1 : 0;
	let frameId = 0;

	const tick = (now: number): void => {
		const dtSeconds = Math.min(0.05, Math.max(0.001, (now - prevTime) / 1000));
		prevTime = now;
		elapsed += dtSeconds;

		const paused = isDragging() || !isVisible();
		const targetAmplitude = paused ? 0 : 1;
		const speed = paused ? 12 : 4.5;
		amplitude += (targetAmplitude - amplitude) * (1 - Math.exp(-speed * dtSeconds));

		const rawX =
			0.68 * Math.sin(elapsed * FREQ_X_PRIMARY + phaseX1) +
			0.32 * Math.sin(elapsed * FREQ_X_SECONDARY + phaseX2);
		const rawY =
			0.68 * Math.cos(elapsed * FREQ_Y_PRIMARY + phaseY1) +
			0.32 * Math.sin(elapsed * FREQ_Y_SECONDARY + phaseY2);

		let x = rawX * ORB_WANDER_RADIUS * amplitude;
		let y = rawY * ORB_WANDER_RADIUS * amplitude;

		const dist = Math.hypot(x, y);
		if (dist > ORB_WANDER_RADIUS && dist > 0) {
			const clampScale = ORB_WANDER_RADIUS / dist;
			x *= clampScale;
			y *= clampScale;
		}

		onUpdate({ x, y }, dtSeconds);
		frameId = window.requestAnimationFrame(tick);
	};

	frameId = window.requestAnimationFrame(tick);

	return () => {
		window.cancelAnimationFrame(frameId);
	};
}
