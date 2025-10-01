'use server';

import { cookies } from 'next/headers';
import en from '@/locales/en.json';
import hi from '@/locales/hi.json';
import ta from '@/locales/ta.json';
import te from '@/locales/te.json';
import ml from '@/locales/ml.json';

const COOKIE_NAME = 'jalsaathi_lang';
export const translations = { en, hi, ta, te, ml };
export type Language = keyof typeof translations;

export async function setLanguage(language: Language) {
  cookies().set(COOKIE_NAME, language, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 60 * 60 * 24 * 365, // One year
    path: '/',
  });
}

export async function getLanguage(): Promise<Language> {
  const cookieStore = cookies();
  const lang = cookieStore.get(COOKIE_NAME)?.value;
  return lang && lang in translations ? (lang as Language) : 'en';
}

export async function getTranslations() {
    const lang = await getLanguage();
    return translations[lang];
}
