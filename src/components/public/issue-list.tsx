'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Clock, CheckCircle, XCircle, Play, Check, Wrench, ShieldAlert,
  Droplets, Power, Waves, Trash2, Road, Lightbulb, type LucideIcon
} from 'lucide-react';
import { PublicIssue } from '@/lib/placeholder-data';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

const statusConfig: Record<PublicIssue['status'], { variant: 'default' | 'secondary' | 'destructive' | 'outline'; icon: LucideIcon; }> = {
    'Pending Review': { variant: 'default', icon: Clock },
    'Approved': { variant: 'secondary', icon: CheckCircle },
    'Rejected': { variant: 'destructive', icon: XCircle },
    'Assigned': { variant: 'secondary', icon: Play },
    'In-Progress': { variant: 'default', icon: Wrench },
    'Resolved': { variant: 'outline', icon: Check },
};

const categoryIcons: Record<PublicIssue['category'], LucideIcon> = {
    'Leakage': ShieldAlert,
    'Pipe Burst': Waves,
    'Water Quality': Droplets,
    'Pump Noise': Power,
    'No Water Supply': PowerOff,
    'Streetlight Out': Lightbulb,
    'Garbage Overflow': Trash2,
    'Blocked Drain': Waves,
    'Road Damage': Road,
    'Other': MessageSquare,
};

const IssueCard = ({ issue }: { issue: PublicIssue }) => {
  const config = statusConfig[issue.status];
  const Icon = categoryIcons[issue.category] || MessageSquare;

  return (
    <Card className="overflow-hidden flex flex-col hover:shadow-md transition-shadow cursor-pointer">
      <CardHeader className="p-4 flex-row items-start gap-4 space-y-0">
          <div className="p-3 bg-muted rounded-lg">
             <Icon className="h-6 w-6 text-muted-foreground" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-base">{issue.title}</CardTitle>
            <CardDescription>Submitted {formatDistanceToNow(new Date(issue.submittedAt), { addSuffix: true })}</CardDescription>
          </div>
      </CardHeader>
      <CardFooter className="p-4 bg-muted/50">
        <Badge variant={config.variant} className="flex items-center gap-1.5 whitespace-nowrap">
          <config.icon className="h-3.5 w-3.5" />
          {issue.status}
        </Badge>
      </CardFooter>
    </Card>
  );
};

export const IssueList = ({ issues }: { issues: PublicIssue[] }) => {
  if (issues.length === 0) {
    return (
      <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
        <MessageSquare className="h-12 w-12 text-muted-foreground" />
        <p className="mt-4 text-sm font-medium text-muted-foreground">No issues reported yet.</p>
        <p className="text-xs text-muted-foreground">Click "Raise New Issue" to get started.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {issues.map((issue) => (
        <IssueCard key={issue.id} issue={issue} />
      ))}
    </div>
  );
};
