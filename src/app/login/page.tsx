
'use client';

import React, { useState } from 'react';
import { Logo } from '@/components/icons/logo';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { roles, UserRole } from '@/lib/roles';
import { ArrowLeft } from 'lucide-react';
import { LoginForm } from '@/components/auth/login-form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function LoginPage() {
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [language, setLanguage] = useState('en');

  if (selectedRole) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
         <Card className="w-full max-w-sm">
            <CardHeader className="relative items-center text-center">
                <Button variant="ghost" size="icon" className="absolute left-4 top-4" onClick={() => setSelectedRole(null)}>
                    <ArrowLeft />
                    <span className="sr-only">Back</span>
                </Button>
                <Logo className="mb-4 h-12 w-12 text-primary" />
                <CardTitle className="text-2xl font-headline">Jala Suraksha</CardTitle>
                <CardDescription>Sign in as {roles[selectedRole].name}</CardDescription>
            </CardHeader>
            <CardContent>
                <LoginForm role={selectedRole} />
            </CardContent>
        </Card>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="text-center mb-8">
        <Logo className="mb-4 h-14 w-14 text-primary inline-block" />
        <h1 className="text-3xl font-bold font-headline">Welcome to Jala Suraksha</h1>
        <p className="text-muted-foreground mt-2">Select your role to sign in</p>
      </div>

      <Card className="w-full max-w-2xl p-6 mb-8">
        <div className="flex flex-col items-center">
            <p className="text-sm text-center text-muted-foreground mb-2">
                Please select your preferred language / कृपया अपनी पसंदीदा भाषा चुनें /<br/> 
                தயவுசெய்து விருப்ப மொழியைத் தேர்ந்தெடுக்கவும் / దయచేసి మీ ఇష్టభాషను ఎంచుకోండి /<br/> 
                ദയവായി നിങ്ങളുടെ ഇഷ്ടഭാഷ തിരഞ്ഞെടുക്കുക
            </p>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-[280px]">
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="hi">हिंदी</SelectItem>
                <SelectItem value="ta">தமிழ்</SelectItem>
                <SelectItem value="te">తెలుగు</SelectItem>
                <SelectItem value="ml">മലയാളം</SelectItem>
              </SelectContent>
            </Select>
        </div>
      </Card>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl">
        {(Object.keys(roles) as UserRole[]).map((role) => (
          <Card 
            key={role}
            className="cursor-pointer hover:bg-muted/50 hover:border-primary transition-all"
            onClick={() => setSelectedRole(role)}
          >
            <CardHeader>
              <CardTitle>{roles[role].name}</CardTitle>
              <CardDescription>Click to sign in as a {roles[role].name}.</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>
    </main>
  );
}
