import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import zh from './locales/zh.json';
import ru from './locales/ru.json';
import ar from './locales/ar.json';
import ovisEn from './locales/ovis/en.json';
import ovisZh from './locales/ovis/zh.json';
import ovisRu from './locales/ovis/ru.json';
import ovisAr from './locales/ovis/ar.json';
import brandZh from './locales/brand/zh.json';
import brandEn from './locales/brand/en.json';
import brandRu from './locales/brand/ru.json';
import brandAr from './locales/brand/ar.json';

import f4aZh from './locales/f4a/zh.json';
import f4aEn from './locales/f4a/en.json';
import f4aRu from './locales/f4a/ru.json';
import f4aAr from './locales/f4a/ar.json';

const resources = {
  en: { translation: { ...en, ovis: ovisEn, brand: brandEn, f4a: f4aEn } },
  zh: { translation: { ...zh, ovis: ovisZh, brand: brandZh, f4a: f4aZh } },
  ru: { translation: { ...ru, ovis: ovisRu, brand: brandRu, f4a: f4aRu } },
  ar: { translation: { ...ar, ovis: ovisAr, brand: brandAr, f4a: f4aAr } },
};

const getInitialLang = () => {
  if (typeof window === 'undefined') {
    return 'en';
  }
  const pathLang = window.location.pathname.split('/')[1];
  if (Object.prototype.hasOwnProperty.call(resources, pathLang)) return pathLang;
  const stored = window.localStorage.getItem('lang');
  if (stored === 'en' || stored === 'zh' || stored === 'ru' || stored === 'ar') {
    return stored;
  }
  return 'en';
};

i18n.use(initReactI18next).init({
  resources,
  lng: getInitialLang(),
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
  returnObjects: true,
});

export default i18n;
