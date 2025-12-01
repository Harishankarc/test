'use client';

import React from 'react';
import { initialPublicIssues, PublicIssue } from '@/lib/placeholder-data';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import {
  AlertTriangle,
  Droplet,
  Power,
  Wrench,
  Lightbulb,
  Trash2,
  Waves,
  CircleAlert,
  CircleSlash,
  LucideIcon,
  PowerOff
} from 'lucide-react';
import { cn } from '@/lib/utils';

const categoryIcons: Record<PublicIssue['category'], LucideIcon> = {
    'Leakage': Waves,
    'Pipe Burst': AlertTriangle,
    'Water Quality': Droplet,
    'Pump Noise': Power,
    'No Water Supply': PowerOff,
    'Streetlight Out': Lightbulb,
    'Garbage Overflow': Trash2,
    'Blocked Drain': Waves,
    'Road Damage': Wrench,
    'Other': CircleAlert,
};

const statusVariant: Record<PublicIssue['status'], 'default' | 'secondary' | 'destructive' | 'outline'> = {
    'Pending Review': 'default',
    'Approved': 'secondary',
    'Rejected': 'destructive',
    'Assigned': 'secondary',
    'In-Progress': 'secondary',
    'Resolved': 'outline',
};

const IssueCard = ({ issue }: { issue: PublicIssue }) => {
    const Icon = categoryIcons[issue.category] || CircleAlert;

    return (
        <Card className="hover:border-primary/50 transition-colors">
            <CardHeader className="flex-row items-start gap-4 space-y-0 pb-3">
                 <div className="bg-muted p-3 rounded-full">
                    <Icon className="h-5 w-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                     <div className="flex justify-between items-center mb-1">
                        <CardTitle className="text-md font-semibold">{issue.title}</CardTitle>
                        <Badge variant={statusVariant[issue.status]}>{issue.status}</Badge>
                    </div>
                    <CardDescription className="text-xs">
                        {issue.category} &middot; Reported {formatDistanceToNow(new Date(issue.submittedAt), { addSuffix: true })}
                    </CardDescription>
                </div>
            </CardHeader>
        </Card>
    );
};


export function IssueList() {
    const [issues] = React.useState<PublicIssue[]>(initialPublicIssues);
    
    if (issues.length === 0) {
        return (
            <div className="h-48 flex flex-col items-center justify-center rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground">You haven't reported any issues yet.</p>
            </div>
        );
    }
    
    return (
        <div className="space-y-3">
            {issues.map((issue) => (
                <IssueCard key={issue.id} issue={issue} />
            ))}
        </div>
    );
}

    