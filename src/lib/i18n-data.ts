import en from '@/locales/en.json';
import hi from '@/locales/hi.json';
import ta from '@/locales/ta.json';
import te from '@/locales/te.json';
import ml from '@/locales/ml.json';
import mr from '@/locales/mr.json';
import kn from '@/locales/kn.json';

export const translations = { en, hi, ta, te, ml, mr, kn };
export type Language = keyof typeof translations;
