'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Megaphone, MessageSquare, CheckSquare, Droplets, Home } from 'lucide-react';

const steps = [
  {
    icon: Home,
    title: 'Check the Home Dashboard',
    description: 'See quick updates, supply schedules, and access key features right from the home screen.',
  },
  {
    icon: Megaphone,
    title: 'Read Community Updates',
    description: 'Stay informed about maintenance, shutdowns, and other announcements from your Gram Panchayat.',
  },
  {
    icon: MessageSquare,
    title: 'Raise a New Issue',
    description: 'Report problems like leakages or no water supply through the "Issues" section.',
  },
  {
    icon: CheckSquare,
    title: 'Track Your Issue Status',
    description: 'Follow the progress of your reported issues and see when they are resolved.',
  },
  {
    icon: Droplets,
    title: 'View Water Quality Info',
    description: 'Check the latest water quality test results for your area to ensure it is safe.',
  },
];

export default function HowToUsePage() {
  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>How to Use the App</CardTitle>
                <CardDescription>A simple guide to the Jala Suraksha public portal.</CardDescription>
            </CardHeader>
        </Card>
      {steps.map((step, index) => (
        <Card key={index}>
          <CardContent className="p-6 flex items-center gap-6">
            <div className="bg-primary/10 p-4 rounded-full">
              <step.icon className="h-8 w-8 text-primary" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold">{`${index + 1}. ${step.title}`}</h3>
              <p className="text-muted-foreground text-sm">{step.description}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
