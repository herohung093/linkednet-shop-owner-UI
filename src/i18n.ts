import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import moment from 'moment';
import 'moment/dist/locale/vi';
import translationEN from './locales/en-translation.json';
import translationVI from './locales/vi-translation.json';

// The booking calendar's weeks start on Sunday in every language.
moment.updateLocale('vi', { week: { dow: 0, doy: 6 } });
// Loading or updating a locale also activates it, so go back to English.
moment.locale('en');

export type Language = 'en' | 'vi';
const LANGUAGE_KEY = 'language';

const resources = {
  en: {
    translation: translationEN,
  },
  vi: {
    translation: translationVI,
  },
};

const savedLanguage: Language =
  localStorage.getItem(LANGUAGE_KEY) === 'vi' ? 'vi' : 'en';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: savedLanguage,
    fallbackLng: 'en',
    keySeparator: false, // keys are flat, e.g. "nav.home"
    interpolation: {
      escapeValue: false,
    },
  });

document.documentElement.lang = savedLanguage;

export const changeLanguage = (language: Language) => {
  localStorage.setItem(LANGUAGE_KEY, language);
  document.documentElement.lang = language;
  return i18n.changeLanguage(language);
};

export default i18n;
