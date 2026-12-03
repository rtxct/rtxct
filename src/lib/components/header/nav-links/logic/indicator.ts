export interface IndicatorMetrics {
	left: number;
	width: number;
}

export function measureIndicatorElement(el: HTMLAnchorElement | undefined): IndicatorMetrics {
	if (!el) {
		return { left: 0, width: 0 };
	}
	return {
		left: el.offsetLeft,
		width: el.offsetWidth
	};
}

export function observeIndicatorContainer(
	container: HTMLElement,
	onMeasure: () => void
): () => void {
	let active = true;
	const update = (): void => {
		if (!active) return;
		onMeasure();
	};

	const observer = new ResizeObserver(update);
	observer.observe(container);

	if (typeof document !== 'undefined' && document.fonts) {
		void document.fonts.ready.then(update);
	}

	return () => {
		active = false;
		observer.disconnect();
	};
}
