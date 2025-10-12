'use client';

import React, { createContext, useContext } from 'react';

type Translations = {
    [key: string]: string;
};

const I18nContext = createContext<Translations | null>(null);

export function I18nProvider({ translations, children }: { translations: Translations, children: React.ReactNode }) {
    return (
        <I18nContext.Provider value={translations}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    const context = useContext(I18nContext);
    if (context === null) {
        throw new Error('useI18n must be used within an I18nProvider');
    }
    return context;
}
