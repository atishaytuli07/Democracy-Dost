import en from '../../content/i18n/en.json';
import hi from '../../content/i18n/hi.json';
import hinglish from '../../content/i18n/hinglish.json';

export type Lang = 'en' | 'hi' | 'hinglish';
export type Dictionary = typeof en;

export const dictionaries: Record<Lang, Dictionary> = { en, hi, hinglish };
export const defaultLang: Lang = 'en';

export const langLabels: Record<Lang, string> = {
  en: 'English',
  hi: 'हिंदी',
  hinglish: 'Hinglish',
};
