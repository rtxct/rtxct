export interface Point {
	x: number;
	y: number;
}

export function lerpAngle(current: number, target: number, factor: number): number {
	let diff = target - current;
	while (diff < -Math.PI) diff += Math.PI * 2;
	while (diff > Math.PI) diff -= Math.PI * 2;
	return current + diff * factor;
}

export function localToWorld(
	originX: number,
	originY: number,
	angle: number,
	lx: number,
	ly: number
): Point {
	const cos = Math.cos(angle);
	const sin = Math.sin(angle);
	return {
		x: originX + (lx * cos - ly * sin),
		y: originY + (lx * sin + ly * cos)
	};
}

export function clampOffset(pos: Point, target: Point, maxStretch: number): void {
	const dx = pos.x - target.x;
	const dy = pos.y - target.y;
	const dist = Math.hypot(dx, dy);
	if (dist > maxStretch && dist > 0) {
		const ratio = maxStretch / dist;
		pos.x = target.x + dx * ratio;
		pos.y = target.y + dy * ratio;
	}
}

export function buildRoundedPolygonPath(points: Point[], radii: number[]): string {
	const n = points.length;
	let d = '';

	for (let i = 0; i < n; i++) {
		const prev = points[(i - 1 + n) % n];
		const curr = points[i];
		const next = points[(i + 1) % n];
		const r = radii[i];

		const v1x = prev.x - curr.x;
		const v1y = prev.y - curr.y;
		const len1 = Math.hypot(v1x, v1y) || 1;

		const v2x = next.x - curr.x;
		const v2y = next.y - curr.y;
		const len2 = Math.hypot(v2x, v2y) || 1;

		const safeR = Math.min(r, len1 * 0.495, len2 * 0.495);

		const startX = curr.x + (v1x / len1) * safeR;
		const startY = curr.y + (v1y / len1) * safeR;

		const endX = curr.x + (v2x / len2) * safeR;
		const endY = curr.y + (v2y / len2) * safeR;

		d +=
			i === 0
				? `M ${startX.toFixed(2)},${startY.toFixed(2)} `
				: `L ${startX.toFixed(2)},${startY.toFixed(2)} `;
		d += `Q ${curr.x.toFixed(2)},${curr.y.toFixed(2)} ${endX.toFixed(2)},${endY.toFixed(2)} `;
	}

	return d + 'Z';
}
