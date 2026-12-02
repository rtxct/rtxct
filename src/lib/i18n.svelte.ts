import en from './locales/en_US.locale.json';
import pt from './locales/pt_BR.locale.json';

const dictionaries = { en, pt };

export type LocaleCode = keyof typeof dictionaries;

let currentLang = $state<LocaleCode>('en');

export const i18n = {
	get lang() {
		return currentLang;
	},

	set lang(value: LocaleCode) {
		currentLang = value;

		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('lang', value);
		}
		if (typeof document !== 'undefined') {
			document.documentElement.lang = value;
		}
	},

	get t() {
		return dictionaries[currentLang];
	},

	get locales() {
		return (Object.keys(dictionaries) as LocaleCode[]).map((code) => ({
			code,
			abbreviation: dictionaries[code].abbreviation
		}));
	},

	init() {
		if (typeof window === 'undefined') return;

		const saved = localStorage.getItem('lang');
		if (saved && saved in dictionaries) {
			this.lang = saved as LocaleCode;
		} else if (typeof document !== 'undefined') {
			document.documentElement.lang = currentLang;
		}
	}
};
