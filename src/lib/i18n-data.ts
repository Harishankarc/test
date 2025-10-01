import en from '@/locales/en.json';
import hi from '@/locales/hi.json';
import ta from '@/locales/ta.json';
import te from '@/locales/te.json';
import ml from '@/locales/ml.json';
import mr from '@/locales/mr.json';

export const translations = { en, hi, ta, te, ml, mr };
export type Language = keyof typeof translations;
