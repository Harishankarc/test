
'use server';

import { cookies } from 'next/headers';
import type { Language } from '@/lib/i18n-data';
import { translations } from '@/lib/i18n-data';

const COOKIE_NAME = 'jala_suraksha_lang';

export async function setLanguage(language: Language) {
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, language, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    maxAge: 60 * 60 * 24 * 365, // One year
    path: '/',
  });
}

export async function getLanguage(): Promise<Language> {
  const cookieStore = await cookies();
  const langCookie = cookieStore.get(COOKIE_NAME);
  const lang = langCookie?.value;
  return lang && lang in translations ? (lang as Language) : 'en';
}

export async function getTranslations() {
    const lang = await getLanguage();
    return translations[lang];
}
