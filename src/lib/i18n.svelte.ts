import en from './locales/en_US.locale.json';
import pt from './locales/pt_BR.locale.json';

const dictionaries = { en, pt };

let currentLang = $state<'en' | 'pt'>('en');

export const i18n = {
    get lang() {
        return currentLang;
    },

    set lang(value: 'en' | 'pt') {
        currentLang = value;
    },

    get t() {
        return dictionaries[currentLang];
    }
};
