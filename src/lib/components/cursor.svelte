<script lang="ts">
    import { onMount } from 'svelte';

    interface Point {
        x: number;
        y: number;
    }

    let pathD = $state('');
    let isHovering = $state(false);

    onMount(() => {
        if (
            window.matchMedia('(pointer: coarse)').matches ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ) {
            return;
        }

        let mouseX = window.innerWidth / 2;
        let mouseY = window.innerHeight / 2;
        let prevX = mouseX;
        let prevY = mouseY;

        let targetAngle = -Math.PI * 0.65;
        let currentAngle = targetAngle;

        let leftWingPos: Point = { x: mouseX - 9, y: mouseY + 23 };
        let rightWingPos: Point = { x: mouseX + 19, y: mouseY + 13 };

        let isClicking = false;
        let frameId: number;

        const handleMouseMove = (e: MouseEvent): void => {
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

        const handleMouseDown = (): void => {
            isClicking = true;
        };

        const handleMouseUp = (): void => {
            isClicking = false;
        };

        const handleMouseOver = (e: MouseEvent): void => {
            const target = e.target instanceof Element ? e.target : null;
            isHovering = Boolean(
                target?.closest('button, a, [role="button"], input, select, textarea')
            );
        };

        function lerpAngle(current: number, target: number, factor: number): number {
            let diff = target - current;
            while (diff < -Math.PI) diff += Math.PI * 2;
            while (diff > Math.PI) diff -= Math.PI * 2;
            return current + diff * factor;
        }

        function localToWorld(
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

        function clampOffset(pos: Point, target: Point, maxStretch: number): void {
            const dx = pos.x - target.x;
            const dy = pos.y - target.y;
            const dist = Math.hypot(dx, dy);
            if (dist > maxStretch && dist > 0) {
                const ratio = maxStretch / dist;
                pos.x = target.x + dx * ratio;
                pos.y = target.y + dy * ratio;
            }
        }

        function buildRoundedPolygonPath(points: Point[], radii: number[]): string {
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

        function animate(): void {
            currentAngle = lerpAngle(currentAngle, targetAngle, 0.26);

            const scale = isClicking ? 0.87 : isHovering ? 1.14 : 1.0;
            const noseTip: Point = { x: mouseX, y: mouseY };

            const leftWingTarget = localToWorld(
                mouseX,
                mouseY,
                currentAngle,
                -24 * scale,
                -12.2 * scale
            );
            const rightWingTarget = localToWorld(
                mouseX,
                mouseY,
                currentAngle,
                -24 * scale,
                12.2 * scale
            );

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
                x: notchTarget.x * 0.58 + ((leftWingPos.x + rightWingPos.x) * 0.5) * 0.42,
                y: notchTarget.y * 0.58 + ((leftWingPos.y + rightWingPos.y) * 0.5) * 0.42
            };

            const vertices: Point[] = [noseTip, rightWingPos, backNotch, leftWingPos];
            const cornerRadii: number[] = [4.6 * scale, 7.2 * scale, 6.8 * scale, 7.2 * scale];

            pathD = buildRoundedPolygonPath(vertices, cornerRadii);
            frameId = requestAnimationFrame(animate);
        }

        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        window.addEventListener('mousedown', handleMouseDown);
        window.addEventListener('mouseup', handleMouseUp);
        document.addEventListener('mouseover', handleMouseOver);
        frameId = requestAnimationFrame(animate);

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mousedown', handleMouseDown);
            window.removeEventListener('mouseup', handleMouseUp);
            document.removeEventListener('mouseover', handleMouseOver);
        };
    });
</script>

<svg class="cursor-canvas" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <defs>
        <linearGradient id="bibata-ice-fill" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" class="fill-start" />
            <stop offset="100%" class="fill-end" />
        </linearGradient>
        <linearGradient id="bibata-ice-hover" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" class="hover-fill-start" />
            <stop offset="45%" class="hover-fill-start" />
            <stop offset="100%" class="hover-fill-end" />
        </linearGradient>
    </defs>

    {#if pathD}
        <path d={pathD} class="bibata-cursor" class:is-hovering={isHovering} />
    {/if}
</svg>

<style>
    :global(*) {
        cursor: none !important;
    }

    .cursor-canvas {
        position: fixed;
        inset: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        z-index: 9999;
        view-transition-name: custom-cursor;
    }

    .fill-start {
        stop-color: var(--color-text-primary);
    }

    .fill-end {
        stop-color: color-mix(in srgb, var(--color-text-primary) 82%, var(--color-text-secondary));
    }

    .hover-fill-start {
        stop-color: var(--color-text-primary);
    }

    .hover-fill-end {
        stop-color: color-mix(in srgb, var(--color-text-primary) 40%, var(--color-accent-primary));
    }

    .bibata-cursor {
        fill: url(#bibata-ice-fill);
        stroke: var(--color-background-base);
        stroke-width: 2.15;
        stroke-linejoin: round;
        stroke-linecap: round;
        filter: drop-shadow(
            0 3px 6px color-mix(in srgb, var(--color-background-recessed) 45%, transparent)
        );
        transition: stroke 0.15s ease;
    }

    .bibata-cursor.is-hovering {
        fill: url(#bibata-ice-hover);
        stroke: var(--color-text-on-accent);
    }

    @media (pointer: coarse), (prefers-reduced-motion: reduce) {
        :global(*) {
            cursor: auto !important;
        }
        .cursor-canvas {
            display: none;
        }
    }
</style>
