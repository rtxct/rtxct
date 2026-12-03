export type EffectPalette = [string, string, string];

export function readEffectPalette(): EffectPalette {
	const styles = getComputedStyle(document.documentElement);
	return [
		styles.getPropertyValue('--color-text-secondary').trim(),
		styles.getPropertyValue('--color-accent-emphasis').trim(),
		styles.getPropertyValue('--color-accent-primary').trim()
	];
}

export function observeEffectPalette(onChange: (palette: EffectPalette) => void): () => void {
	onChange(readEffectPalette());

	const observer = new MutationObserver(() => {
		onChange(readEffectPalette());
	});
	observer.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ['style']
	});

	return () => {
		observer.disconnect();
	};
}
