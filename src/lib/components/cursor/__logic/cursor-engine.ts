import {
	buildRoundedPolygonPath,
	clampOffset,
	lerpAngle,
	localToWorld,
	type Point
} from './cursor-geometry.ts';

export interface CursorCallbacks {
	onPathUpdate: (d: string) => void;
	onHoverChange: (hovering: boolean) => void;
}

export function shouldDisableCursor(): boolean {
	return (
		window.matchMedia('(pointer: coarse)').matches ||
		window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
}

export function isInteractiveTarget(target: EventTarget | null): boolean {
	const el = target instanceof Element ? target : null;
	return Boolean(el?.closest('button, a, [role="button"], input, select, textarea'));
}

export function startCursorAnimation({ onPathUpdate, onHoverChange }: CursorCallbacks): () => void {
	if (shouldDisableCursor()) {
		return () => {};
	}

	let mouseX = window.innerWidth / 2;
	let mouseY = window.innerHeight / 2;
	let prevX = mouseX;
	let prevY = mouseY;

	let targetAngle = -Math.PI * 0.65;
	let currentAngle = targetAngle;

	const leftWingPos: Point = { x: mouseX - 9, y: mouseY + 23 };
	const rightWingPos: Point = { x: mouseX + 19, y: mouseY + 13 };

	let isHovering = false;
	let isClicking = false;
	let frameId = 0;

	const handlePointerMove = (e: PointerEvent): void => {
		mouseX = e.clientX;
		mouseY = e.clientY;

		const dx = mouseX - prevX;
		const dy = mouseY - prevY;
		if (Math.hypot(dx, dy) > 1.5) {
			targetAngle = Math.atan2(dy, dx);
			prevX = mouseX;
			prevY = mouseY;
		}
	};

	const handlePointerDown = (): void => {
		isClicking = true;
	};

	const handlePointerUp = (): void => {
		isClicking = false;
	};

	const handlePointerOver = (e: PointerEvent): void => {
		isHovering = isInteractiveTarget(e.target);
		onHoverChange(isHovering);
	};

	function animate(): void {
		currentAngle = lerpAngle(currentAngle, targetAngle, 0.26);

		const scale = isClicking ? 0.87 : isHovering ? 1.14 : 1.0;
		const noseTip: Point = { x: mouseX, y: mouseY };

		const leftWingTarget = localToWorld(mouseX, mouseY, currentAngle, -24 * scale, -12.2 * scale);
		const rightWingTarget = localToWorld(mouseX, mouseY, currentAngle, -24 * scale, 12.2 * scale);

		const wingInertia = 0.21;
		const maxStretch = 8.5 * scale;

		leftWingPos.x += (leftWingTarget.x - leftWingPos.x) * wingInertia;
		leftWingPos.y += (leftWingTarget.y - leftWingPos.y) * wingInertia;
		clampOffset(leftWingPos, leftWingTarget, maxStretch);

		rightWingPos.x += (rightWingTarget.x - rightWingPos.x) * wingInertia;
		rightWingPos.y += (rightWingTarget.y - rightWingPos.y) * wingInertia;
		clampOffset(rightWingPos, rightWingTarget, maxStretch);

		const notchTarget = localToWorld(mouseX, mouseY, currentAngle, -19.5 * scale, 0);
		const backNotch: Point = {
			x: notchTarget.x * 0.58 + (leftWingPos.x + rightWingPos.x) * 0.5 * 0.42,
			y: notchTarget.y * 0.58 + (leftWingPos.y + rightWingPos.y) * 0.5 * 0.42
		};

		const vertices: Point[] = [noseTip, rightWingPos, backNotch, leftWingPos];
		const cornerRadii: number[] = [4.6 * scale, 7.2 * scale, 6.8 * scale, 7.2 * scale];

		onPathUpdate(buildRoundedPolygonPath(vertices, cornerRadii));
		frameId = requestAnimationFrame(animate);
	}

	window.addEventListener('pointermove', handlePointerMove, { passive: true });
	window.addEventListener('pointerdown', handlePointerDown);
	window.addEventListener('pointerup', handlePointerUp);
	window.addEventListener('pointercancel', handlePointerUp);
	document.addEventListener('pointerover', handlePointerOver);
	frameId = requestAnimationFrame(animate);

	return () => {
		cancelAnimationFrame(frameId);
		window.removeEventListener('pointermove', handlePointerMove);
		window.removeEventListener('pointerdown', handlePointerDown);
		window.removeEventListener('pointerup', handlePointerUp);
		window.removeEventListener('pointercancel', handlePointerUp);
		document.removeEventListener('pointerover', handlePointerOver);
	};
}
