<script lang="ts">
	import { onMount } from 'svelte';

	interface Particle {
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

	let canvasEl = $state<HTMLCanvasElement>();

	onMount(() => {
		const canvas = canvasEl;
		if (!canvas) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const TAU = Math.PI * 2;
		const GRID_SPACING = 76;
		let width = window.innerWidth;
		let height = window.innerHeight;
		let circleRadius = Math.min(170, Math.max(110, Math.min(width, height) * 0.17));
		let palette: [string, string, string] = ['', '', ''];

		const particles: Particle[] = [];

		let mouseX = width / 2;
		let mouseY = height / 2;
		let smoothMouseX = mouseX;
		let smoothMouseY = mouseY;
		let hasPointer = false;
		let pointerActive = false;
		let presence = 0;

		function readPalette(): void {
			const styles = getComputedStyle(document.documentElement);
			palette = [
				styles.getPropertyValue('--color-text-secondary').trim(),
				styles.getPropertyValue('--color-accent-emphasis').trim(),
				styles.getPropertyValue('--color-accent-primary').trim()
			];
		}

		function pickColorIndex(): 0 | 1 | 2 {
			const roll = Math.random();
			if (roll < 0.48) return 0;
			if (roll < 0.8) return 1;
			return 2;
		}

		function createParticle(homeX: number, homeY: number): Particle {
			return {
				homeX,
				homeY,
				wanderRadius: 4 + Math.random() * 6,
				freqX: 0.45 + Math.random() * 0.5,
				freqY: 0.45 + Math.random() * 0.5,
				phaseX: Math.random() * TAU,
				phaseY: Math.random() * TAU,
				baseRadius: 1.3 + Math.random() * 0.7,
				baseAlpha: 0.28 + Math.random() * 0.26,
				colorIndex: pickColorIndex()
			};
		}

		function rebuildGrid(): void {
			const cols = Math.max(1, Math.floor(width / GRID_SPACING) + 1);
			const rows = Math.max(1, Math.floor(height / GRID_SPACING) + 1);
			const startX = (width - (cols - 1) * GRID_SPACING) / 2;
			const startY = (height - (rows - 1) * GRID_SPACING) / 2;

			particles.length = 0;
			for (let row = 0; row < rows; row++) {
				for (let col = 0; col < cols; col++) {
					particles.push(createParticle(startX + col * GRID_SPACING, startY + row * GRID_SPACING));
				}
			}
		}

		function resize(): void {
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = window.innerWidth;
			height = window.innerHeight;
			circleRadius = Math.min(170, Math.max(110, Math.min(width, height) * 0.17));

			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			rebuildGrid();
		}

		const handleMouseMove = (event: MouseEvent): void => {
			mouseX = event.clientX;
			mouseY = event.clientY;
			if (!hasPointer) {
				smoothMouseX = mouseX;
				smoothMouseY = mouseY;
				hasPointer = true;
			}
			pointerActive = true;
		};

		const handlePointerLeave = (): void => {
			pointerActive = false;
		};

		readPalette();
		resize();

		const styleObserver = new MutationObserver(readPalette);
		styleObserver.observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['style']
		});

		window.addEventListener('resize', resize);
		window.addEventListener('mousemove', handleMouseMove);
		window.addEventListener('blur', handlePointerLeave);
		document.addEventListener('mouseleave', handlePointerLeave);

		let frameId = 0;
		let lastTime = performance.now();

		function render(now: number): void {
			const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
			lastTime = now;
			const time = now * 0.001;

			const followFactor = 1 - Math.exp(-10 * dt);
			smoothMouseX += (mouseX - smoothMouseX) * followFactor;
			smoothMouseY += (mouseY - smoothMouseY) * followFactor;

			const targetPresence = pointerActive ? 1 : 0;
			presence += (targetPresence - presence) * (1 - Math.exp(-8 * dt));

			if (palette[0]) {
				ctx.clearRect(0, 0, width, height);

				for (const p of particles) {
					const x = p.homeX + Math.cos(time * p.freqX + p.phaseX) * p.wanderRadius;
					const y = p.homeY + Math.sin(time * p.freqY + p.phaseY) * p.wanderRadius;

					let sizeScale = 1;
					let alphaScale = 1;

					if (presence > 0.005) {
						const dx = x - smoothMouseX;
						const dy = y - smoothMouseY;
						const dist = Math.hypot(dx, dy);
						const normDist = dist / circleRadius;

						const innerT = Math.min(1, normDist / 1.05);
						const innerFalloff = innerT * innerT * (3 - 2 * innerT);
						const haloSigma = normDist <= 1.05 ? 0.22 : 0.55;
						const halo = Math.exp(-Math.pow((normDist - 1.05) / haloSigma, 2));

						const targetSize = 0.32 + 0.68 * innerFalloff + 0.78 * halo;
						const targetAlpha = 0.35 + 0.65 * innerFalloff + 0.28 * halo;

						sizeScale = 1 + (targetSize - 1) * presence;
						alphaScale = Math.min(1.35, 1 + (targetAlpha - 1) * presence);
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

			frameId = window.requestAnimationFrame(render);
		}

		frameId = window.requestAnimationFrame(render);

		return () => {
			window.cancelAnimationFrame(frameId);
			styleObserver.disconnect();
			window.removeEventListener('resize', resize);
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('blur', handlePointerLeave);
			document.removeEventListener('mouseleave', handlePointerLeave);
		};
	});
</script>

<canvas bind:this={canvasEl} class="effect-canvas" aria-hidden="true"></canvas>

<style>
	.effect-canvas {
		position: fixed;
		inset: 0;
		width: 100vw;
		height: 100vh;
		pointer-events: none;
		z-index: -1;
	}

	@media (prefers-reduced-motion: reduce) {
		.effect-canvas {
			display: none;
		}
	}
</style>
