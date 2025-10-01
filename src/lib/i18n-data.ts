import en from '@/locales/en.json';
import hi from '@/locales/hi.json';
import ta from '@/locales/ta.json';
import te from '@/locales/te.json';
import ml from '@/locales/ml.json';

export const translations = { en, hi, ta, te, ml };
export type Language = keyof typeof translations;
