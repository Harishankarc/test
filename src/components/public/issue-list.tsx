
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';
import type { PublicIssue } from '@/lib/placeholder-data';
import { Droplets, Power, Lightbulb, Trash2, Waves, Wrench, Siren, HelpCircle, MessageSquare, PowerOff } from 'lucide-react';

const categoryIcons: Record<PublicIssue['category'], React.ElementType> = {
    'Leakage': Waves,
    'Pipe Burst': Siren,
    'Water Quality': Droplets,
    'Pump Noise': Power,
    'No Water Supply': PowerOff,
    'Streetlight Out': Lightbulb,
    'Garbage Overflow': Trash2,
    'Blocked Drain': Waves,
    'Road Damage': Wrench,
    'Other': HelpCircle,
};

const statusVariant = {
  'Pending Review': 'default',
  'Approved': 'secondary',
  'Rejected': 'destructive',
  'Assigned': 'default',
  'In-Progress': 'default',
  'Resolved': 'outline',
} as const;


const IssueCard = ({ issue }: { issue: PublicIssue }) => {
    const Icon = categoryIcons[issue.category] || HelpCircle;
    
    return (
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
            <CardContent className="p-4 flex items-start gap-4">
                <div className="p-3 bg-muted rounded-lg">
                    <Icon className="h-6 w-6 text-muted-foreground" />
                </div>
                <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start">
                        <h3 className="font-semibold">{issue.title}</h3>
                        <Badge variant={statusVariant[issue.status]}>{issue.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{issue.manualLocation}</p>
                    <p className="text-xs text-muted-foreground">
                        Submitted {formatDistanceToNow(new Date(issue.submittedAt), { addSuffix: true })}
                    </p>
                </div>
            </CardContent>
        </Card>
    )
}

export function IssueList({ issues }: { issues: PublicIssue[] }) {
  if (issues.length === 0) {
    return (
      <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
        <MessageSquare className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 text-sm font-medium text-muted-foreground">You haven't submitted any issues yet.</p>
        <p className="text-xs text-muted-foreground">Click "Raise New Issue" to get started.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {issues.map((issue) => <IssueCard key={issue.id} issue={issue} />)}
    </div>
  );
}
