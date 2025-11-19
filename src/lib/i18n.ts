
'use server';

import { cookies } from 'next/headers';
import type { Language } from '@/lib/i18n-data';
import { translations } from '@/lib/i18n-data';

const COOKIE_NAME = 'jala_suraksha_lang';

export async function setLanguage(language: Language) {
  cookies().set(COOKIE_NAME, language, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict', // Explicitly set SameSite attribute
    maxAge: 60 * 60 * 24 * 365, // One year
    path: '/',
  });
}

export async function getLanguage(): Promise<Language> {
  const langCookie = await cookies().get(COOKIE_NAME);
  const lang = langCookie?.value;
  return lang && lang in translations ? (lang as Language) : 'en';
}

export async function getTranslations() {
    const lang = await getLanguage();
    return translations[lang];
}
