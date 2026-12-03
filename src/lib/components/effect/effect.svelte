<script lang="ts">
	import { onMount } from 'svelte';
	import { buildParticleGrid, computeCircleRadius, type Particle } from './logic/effect-grid.ts';
	import { observeEffectPalette, type EffectPalette } from './logic/effect-palette.ts';
	import { renderParticleGrid, type PointerTracker } from './logic/effect-renderer.ts';
	import './styles/effect-canvas.css';

	let canvasEl = $state<HTMLCanvasElement>();

	onMount(() => {
		const canvas = canvasEl;
		if (!canvas) return;
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		let width = window.innerWidth;
		let height = window.innerHeight;
		let circleRadius = computeCircleRadius(width, height);
		let palette: EffectPalette = ['', '', ''];
		let particles: Particle[] = [];

		const pointer: PointerTracker = {
			mouseX: width / 2,
			mouseY: height / 2,
			smoothMouseX: width / 2,
			smoothMouseY: height / 2,
			hasPointer: false,
			pointerActive: false,
			presence: 0
		};

		function resize(): void {
			if (!canvas || !ctx) return;
			const dpr = Math.min(window.devicePixelRatio || 1, 2);
			width = window.innerWidth;
			height = window.innerHeight;
			circleRadius = computeCircleRadius(width, height);

			canvas.width = Math.round(width * dpr);
			canvas.height = Math.round(height * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

			particles = buildParticleGrid(width, height);
		}

		const handleMouseMove = (event: MouseEvent): void => {
			pointer.mouseX = event.clientX;
			pointer.mouseY = event.clientY;
			if (!pointer.hasPointer) {
				pointer.smoothMouseX = pointer.mouseX;
				pointer.smoothMouseY = pointer.mouseY;
				pointer.hasPointer = true;
			}
			pointer.pointerActive = true;
		};

		const handlePointerLeave = (): void => {
			pointer.pointerActive = false;
		};

		const stopPaletteObserver = observeEffectPalette((nextPalette) => {
			palette = nextPalette;
		});

		resize();

		window.addEventListener('resize', resize);
		window.addEventListener('mousemove', handleMouseMove);
		window.addEventListener('blur', handlePointerLeave);
		document.addEventListener('mouseleave', handlePointerLeave);

		let frameId = 0;
		let lastTime = performance.now();

		function render(now: number): void {
			if (!ctx) return;
			const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
			lastTime = now;

			const followFactor = 1 - Math.exp(-10 * dt);
			pointer.smoothMouseX += (pointer.mouseX - pointer.smoothMouseX) * followFactor;
			pointer.smoothMouseY += (pointer.mouseY - pointer.smoothMouseY) * followFactor;

			const targetPresence = pointer.pointerActive ? 1 : 0;
			pointer.presence += (targetPresence - pointer.presence) * (1 - Math.exp(-8 * dt));

			renderParticleGrid(
				ctx,
				particles,
				palette,
				pointer,
				{ width, height, circleRadius },
				now * 0.001
			);
			frameId = window.requestAnimationFrame(render);
		}

		frameId = window.requestAnimationFrame(render);

		return () => {
			window.cancelAnimationFrame(frameId);
			stopPaletteObserver();
			window.removeEventListener('resize', resize);
			window.removeEventListener('mousemove', handleMouseMove);
			window.removeEventListener('blur', handlePointerLeave);
			document.removeEventListener('mouseleave', handlePointerLeave);
		};
	});
</script>

<canvas bind:this={canvasEl} class="effect-canvas" aria-hidden="true"></canvas>
