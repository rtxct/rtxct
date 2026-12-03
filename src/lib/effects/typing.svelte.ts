import { untrack } from 'svelte';
import { i18n } from '../i18n.svelte.ts';

export interface HomeSlide {
	id: string;
	title: string;
	body: string;
}

interface SlideTypingState {
	started: boolean;
	chars: number;
	done: boolean;
	nextTickAt: number;
}

const progress = $state<Record<string, SlideTypingState>>({});
let frameId: number | null = null;

function getCharDelay(char: string): number {
	if (char === '.' || char === '!' || char === '?') return 140;
	if (char === ',' || char === ':' || char === ';') return 85;
	if (char === ' ') return 16;
	return 20 + Math.random() * 16;
}

function getTotalLength(id: string): number {
	const slide = i18n.t.home.slides.find((item) => item.id === id);
	return slide ? slide.title.length + slide.body.length : 0;
}

function ensureRunning(): void {
	if (frameId !== null || typeof window === 'undefined') return;
	frameId = window.requestAnimationFrame(step);
}

function step(now: number): void {
	frameId = null;
	let anyActive = false;

	for (const slide of i18n.t.home.slides) {
		const state = progress[slide.id];
		if (!state || !state.started || state.done) continue;

		const total = slide.title.length + slide.body.length;
		if (state.chars >= total) {
			state.chars = total;
			state.done = true;
			continue;
		}

		const fullText = `${slide.title}${slide.body}`;
		let steps = 0;

		while (state.chars < total && now >= state.nextTickAt && steps < 12) {
			const char = fullText[state.chars] ?? '';
			state.chars += 1;
			state.nextTickAt += getCharDelay(char);
			steps += 1;
		}

		if (state.chars >= total) {
			state.chars = total;
			state.done = true;
		} else {
			if (now >= state.nextTickAt) {
				state.nextTickAt = now + 24;
			}
			anyActive = true;
		}
	}

	if (anyActive) {
		ensureRunning();
	}
}

export const homeTyping = {
	startSlide(id: string): void {
		if (typeof window === 'undefined') return;

		untrack(() => {
			if (progress[id]?.started) return;

			const total = getTotalLength(id);
			if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
				progress[id] = {
					started: true,
					chars: total,
					done: true,
					nextTickAt: 0
				};
				return;
			}

			progress[id] = {
				started: true,
				chars: 0,
				done: false,
				nextTickAt: performance.now() + 120
			};
			ensureRunning();
		});
	},

	skipSlide(id: string): void {
		untrack(() => {
			const total = getTotalLength(id);
			progress[id] = {
				started: true,
				chars: total,
				done: true,
				nextTickAt: 0
			};
		});
	},

	getDisplay(slide: HomeSlide): {
		title: string;
		body: string;
		inTitle: boolean;
		done: boolean;
	} {
		const state = progress[slide.id];
		if (state?.done) {
			return {
				title: slide.title,
				body: slide.body,
				inTitle: false,
				done: true
			};
		}

		const total = slide.title.length + slide.body.length;
		const chars = Math.min(state?.chars ?? 0, total);
		const titleChars = Math.min(chars, slide.title.length);
		const bodyChars = Math.max(0, chars - slide.title.length);

		return {
			title: slide.title.slice(0, titleChars),
			body: slide.body.slice(0, bodyChars),
			inTitle: chars < slide.title.length,
			done: state?.started ? chars >= total : false
		};
	}
};
