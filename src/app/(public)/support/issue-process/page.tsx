'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { FilePenLine, UserCheck, UserCog, Wrench, Upload, ClipboardCheck, Bell } from 'lucide-react';

const processSteps = [
  {
    icon: FilePenLine,
    title: '1. You Raise an Issue',
    description: 'You submit a new issue with details and photos through the app.',
  },
  {
    icon: UserCheck,
    title: '2. GP Receives & Assigns',
    description: 'The Gram Panchayat reviews your issue and assigns it to the appropriate person (Operator or Engineer).',
  },
  {
    icon: UserCog,
    title: '3. Operator Takes Action',
    description: 'The assigned operator visits the site and starts working on the repair or task.',
  },
  {
    icon: Wrench,
    title: '4. Task is Completed',
    description: 'The operator completes the required work to resolve the issue.',
  },
  {
    icon: Upload,
    title: '5. Proof is Uploaded',
    description: 'The operator may upload photos of the completed work for verification.',
  },
  {
    icon: ClipboardCheck,
    title: '6. GP Verifies & Resolves',
    description: 'The Gram Panchayat verifies that the work is done and marks the issue as "Resolved."',
  },
  {
    icon: Bell,
    title: '7. You Get Notified',
    description: 'You receive a final confirmation that your issue has been successfully closed.',
  },
];

export default function IssueProcessPage() {
  return (
    <div className="space-y-6">
        <Card>
            <CardHeader>
                <CardTitle>Issue Resolution Process</CardTitle>
                <CardDescription>How your reported issues get resolved, step by step.</CardDescription>
            </CardHeader>
        </Card>
        <div className="relative pl-6">
            {/* Vertical line */}
            <div className="absolute left-[35px] top-0 h-full w-0.5 bg-border -translate-x-1/2"></div>
            
            {processSteps.map((step, index) => (
            <div key={index} className="relative flex items-start gap-6 pb-8">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 border-2 border-primary">
                    <step.icon className="h-7 w-7 text-primary" />
                </div>
                <div className="flex-1 pt-2">
                <h3 className="text-md font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>
                </div>
            </div>
            ))}
      </div>
    </div>
  );
}
