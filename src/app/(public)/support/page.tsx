'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { LifeBuoy, Phone, FileQuestion, BookOpen, GitBranch, Search } from 'lucide-react';
import Link from 'next/link';

const supportCards = [
  {
    href: '/support/contact',
    icon: Phone,
    title: 'Contact Panchayat',
    description: 'Call or message officials directly.',
  },
  {
    href: '/support/faq',
    icon: FileQuestion,
    title: 'FAQ',
    description: 'Find answers to common questions.',
  },
  {
    href: '/support/how-to-use',
    icon: BookOpen,
    title: 'How to Use the App',
    description: 'A step-by-step guide to app features.',
  },
  {
    href: '/support/issue-process',
    icon: GitBranch,
    title: 'Issue Resolution Process',
    description: 'Understand how your issues get solved.',
  },
];

export default function SupportPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LifeBuoy className="h-6 w-6 text-primary" />
            Support & Help
          </CardTitle>
          <CardDescription>Your guide to the Jala Suraksha water system and app.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search help topics..." className="pl-10" />
          </div>
        </CardContent>
      </Card>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {supportCards.map((card) => (
          <Link key={card.href} href={card.href} passHref>
            <Card className="h-full hover:border-primary transition-colors cursor-pointer">
              <CardHeader className="flex-row items-center gap-4 space-y-0">
                <div className="bg-primary/10 p-3 rounded-full">
                    <card.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                    <CardTitle className="text-lg">{card.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                 <p className="text-sm text-muted-foreground">{card.description}</p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
