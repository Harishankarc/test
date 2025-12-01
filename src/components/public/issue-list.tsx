
'use client';

import React from 'react';
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { publicIssuesData, PublicIssue } from '@/lib/placeholder-data';
import { formatDistanceToNow } from 'date-fns';
import { Clock, CheckCircle, CircleAlert, Wrench, MessageSquare, Repeat } from 'lucide-react';

const statusConfig = {
    'Pending Review': { variant: 'default', icon: Clock, label: 'Pending Review' },
    'Approved': { variant: 'secondary', icon: CheckCircle, label: 'Approved' },
    'Rejected': { variant: 'destructive', icon: CircleAlert, label: 'Rejected' },
    'Assigned': { variant: 'default', icon: Wrench, label: 'Assigned' },
    'In-Progress': { variant: 'default', icon: Wrench, label: 'In Progress' },
    'Resolved': { variant: 'outline', icon: CheckCircle, label: 'Resolved' },
} as const;

function IssueCard({ issue }: { issue: PublicIssue }) {
    const config = statusConfig[issue.status];
    return (
        <Card className="hover:border-primary transition-all">
            <CardHeader className="pb-4">
                <div className="flex justify-between items-start gap-4">
                    <CardTitle className="text-md">{issue.title}</CardTitle>
                    <Badge variant={config.variant} className="whitespace-nowrap flex-shrink-0">{config.label}</Badge>
                </div>
                <CardDescription>
                    Reported {formatDistanceToNow(new Date(issue.submittedAt), { addSuffix: true })}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground line-clamp-2">
                    {issue.description}
                </p>
            </CardContent>
        </Card>
    );
}

export function IssueList() {
    const [issues, setIssues] = React.useState<PublicIssue[]>(publicIssuesData);

    if (issues.length === 0) {
        return (
            <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-sm font-medium text-muted-foreground">You haven't reported any issues yet.</p>
                <p className="text-xs text-muted-foreground">Click "Raise New Issue" to get started.</p>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {issues.map(issue => (
                <IssueCard key={issue.id} issue={issue} />
            ))}
        </div>
    );
}
