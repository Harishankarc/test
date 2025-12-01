
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, MessageSquare, AlertTriangle, Droplets, Power, Clock } from 'lucide-react';
import { publicComplaintData, PublicComplaint } from '@/lib/placeholder-data';
import { Badge } from '@/components/ui/badge';

const statusConfig = {
    'Submitted': { variant: 'default', icon: Clock },
    'Under Review': { variant: 'secondary', icon: Clock },
    'Assigned': { variant: 'default', icon: Clock },
    'Work In Progress': { variant: 'default', icon: Clock },
    'Completed': { variant: 'outline', icon: Clock },
    'Rejected': { variant: 'destructive', icon: AlertTriangle },
    'Delayed': { variant: 'destructive', icon: Clock },
} as const;

const categoryIcons = {
    'No Water Supply': Power,
    'Water Leakage': Droplets,
    'Pipeline Burst': AlertTriangle,
    'Low Pressure': Droplets,
    'Contaminated/Muddy Water': Droplets,
    'Pump Not Working': Power,
    'Overflow from Tank': Droplets,
    'Irregular Water Timing': Clock,
    'Other': MessageSquare,
}

const ComplaintCard = ({ complaint }: { complaint: PublicComplaint }) => {
    const config = statusConfig[complaint.status];
    const Icon = categoryIcons[complaint.category];
    return (
        <Card>
            <CardHeader className='pb-2'>
                <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                         <Icon className="h-5 w-5 text-muted-foreground" />
                        <CardTitle className="text-md">{complaint.category}</CardTitle>
                    </div>
                    <Badge variant={config.variant}>{complaint.status}</Badge>
                </div>
            </CardHeader>
            <CardContent>
                <p className="text-sm text-muted-foreground mb-2">ID: {complaint.id}</p>
                <p className="text-sm">{complaint.description}</p>
            </CardContent>
        </Card>
    )
};


export default function PublicComplaintsPage() {
    return (
        <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle>Report a Problem in Your Water Supply</CardTitle>
                    <CardDescription>Your feedback helps us improve our service. Submit a complaint and we will address it promptly.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6">
                    <Button asChild size="lg">
                        <Link href="/public/complaints/new">
                            <PlusCircle className="mr-2 h-5 w-5" />
                            Raise New Complaint
                        </Link>
                    </Button>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>My Submitted Complaints</CardTitle>
                    <CardDescription>Here is a list of your recent complaints and their status.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                     {publicComplaintData.length > 0 ? (
                        publicComplaintData.map(c => <ComplaintCard key={c.id} complaint={c} />)
                    ) : (
                        <div className="text-center text-muted-foreground py-10">
                            <MessageSquare className="h-10 w-10 mx-auto mb-2" />
                            <p>You have not submitted any complaints yet.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
