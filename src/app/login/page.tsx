
'use client';

import React, { useState, useEffect } from 'react';
import { Logo } from '@/components/icons/logo';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { roles, UserRole } from '@/lib/roles';
import { ArrowLeft } from 'lucide-react';
import { LoginForm } from '@/components/auth/login-form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { setLanguage, getLanguage } from '@/lib/i18n';
import type { Language } from '@/lib/i18n-data';
import { translations } from '@/lib/i18n-data';

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [language, setLanguageState] = useState<Language>('en');
  const [isPending, startTransition] = React.useTransition();

  useEffect(() => {
    async function fetchLanguage() {
      const lang = await getLanguage();
      setLanguageState(lang);
    }
    fetchLanguage();
  }, []);

  const handleLanguageChange = (value: Language) => {
    setLanguageState(value);
    startTransition(async () => {
      await setLanguage(value);
    });
  }

  const t = translations[language];

  if (selectedRole) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-gray-100 dark:bg-slate-900 p-4">
         <Card className="w-full max-w-sm">
            <CardHeader className="relative items-center text-center">
                <Button variant="ghost" size="icon" className="absolute left-4 top-4" onClick={() => setSelectedRole(null)}>
                    <ArrowLeft />
                    <span className="sr-only">{t['back_button']}</span>
                </Button>
                <Logo className="mb-4 h-12 w-12 text-primary" />
                <CardTitle className="text-2xl font-headline">Jala Suraksha</CardTitle>
                <CardDescription>{t['sign_in_as']} {roles[selectedRole].name}</CardDescription>
            </CardHeader>
            <CardContent>
                <LoginForm role={selectedRole} translations={t} />
            </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-blue-50 p-4">
      <div className="text-center mb-8">
        <Logo className="mb-4 h-16 w-16 md:h-20 md:w-20 text-primary inline-block" />
        <h1 className="text-3xl font-bold font-headline text-blue-700">Welcome to Jala Suraksha</h1>
        <p className="text-muted-foreground mt-2">{t['select_role_prompt']}</p>
      </div>

      <Card className="w-full max-w-2xl p-6 mb-8 shadow rounded-xl border border-gray-300">
        <div className="flex flex-col items-center">
            <p className="text-sm text-center text-muted-foreground mb-4" dangerouslySetInnerHTML={{ __html: t['select_language_prompt_multi']}} />
            <Select value={language} onValueChange={(value) => handleLanguageChange(value as Language)} disabled={isPending}>
              <SelectTrigger className="w-full max-w-xs">
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिंदी (Hindi)</SelectItem>
                <SelectItem value="ta">தமிழ் (Tamil)</SelectItem>
                <SelectItem value="te">తెలుగు (Telugu)</SelectItem>
                <SelectItem value="ml">മലയാളം (Malayalam)</SelectItem>
                <SelectItem value="mr">मराठी (Marathi)</SelectItem>
              </SelectContent>
            </Select>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        {(Object.keys(roles) as UserRole[]).map((role) => (
          <Card 
            key={role}
            className="cursor-pointer hover:bg-muted/50 hover:border-primary transition-all rounded-lg shadow-sm bg-card"
            onClick={() => setSelectedRole(role)}
          >
            <CardHeader>
              <CardTitle>{t[`${role}_name`]}</CardTitle>
              <CardDescription>{t[`${role}_desc`]}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </main>
  );
}
