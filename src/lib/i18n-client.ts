
'use client';

import { translations } from '@/lib/i18n-data';
import type { Language } from '@/lib/i18n-data';
import { setLanguage as setLanguageServer } from '@/lib/i18n';
import { startTransition } from 'react';

export function getTranslations(lang: Language) {
    return translations[lang];
}

export function setLanguage(language: Language) {
    startTransition(() => {
        setLanguageServer(language);
    });
}

export type { Language };
