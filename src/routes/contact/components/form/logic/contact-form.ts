export interface ContactFormState {
	name: string;
	contact: string;
	message: string;
}

export function createInitialContactForm(): ContactFormState {
	return {
		name: '',
		contact: '',
		message: ''
	};
}

export function handleContactSubmit(event: SubmitEvent): void {
	event.preventDefault();
}
