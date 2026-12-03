export interface SelectorOption<T extends string = string> {
	value: T;
	label: string;
}

export interface SelectorOrigin {
	x: number;
	y: number;
}

export type SelectorMenuAlign = 'center' | 'end';
