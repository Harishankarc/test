'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { PlusCircle, MessageSquare } from 'lucide-react';
import { publicComplaintsData, PublicComplaint } from '@/lib/placeholder-data';
import { Badge } from '@/components/ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { cn } from '@/lib/utils';

const statusConfig = {
  Submitted: { variant: 'default', className: 'bg-yellow-500 hover:bg-yellow-600' },
  'Under Review': { variant: 'default', className: 'bg-orange-500 hover:bg-orange-600' },
  Assigned: { variant: 'default', className: 'bg-blue-500 hover:bg-blue-600' },
  'Work In Progress': { variant: 'default', className: 'bg-teal-500 hover:bg-teal-600' },
  Completed: { variant: 'default', className: 'bg-green-600 hover:bg-green-700' },
  Rejected: { variant: 'destructive', className: '' },
  Delayed: { variant: 'secondary', className: '' },
} as const;


export default function PublicComplaintsPage() {
  const [complaints] = React.useState<PublicComplaint[]>(publicComplaintsData);

  return (
    <div className="space-y-6">
      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle>Report a Problem in Your Water Supply</CardTitle>
          <CardDescription>
            Use this page to raise new issues or track your existing complaints. Your feedback helps us improve our service.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild size="lg" className="w-full max-w-sm">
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
        </CardHeader>
        <CardContent>
          {complaints.length > 0 ? (
            <div className="space-y-4">
              {complaints.map((complaint) => (
                <Card key={complaint.id} className="cursor-pointer hover:bg-muted/50 transition-colors">
                  <CardHeader>
                    <div className="flex justify-between items-start gap-4">
                        <div className="flex items-center gap-3">
                             <complaint.category.icon className="h-8 w-8 text-primary" />
                             <div>
                                <CardTitle className="text-base">{complaint.category.label}</CardTitle>
                                <CardDescription>ID: {complaint.id}</CardDescription>
                             </div>
                        </div>
                        <Badge className={cn(statusConfig[complaint.status].className, 'text-xs')} variant={statusConfig[complaint.status].variant}>
                            {complaint.status}
                        </Badge>
                    </div>
                  </CardHeader>
                   <CardContent>
                        <p className="text-sm text-muted-foreground line-clamp-2">{complaint.description}</p>
                        <p className="text-xs text-muted-foreground mt-2">
                            Reported {formatDistanceToNow(new Date(complaint.submittedAt), { addSuffix: true })}
                        </p>
                   </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center text-center text-muted-foreground p-8 border-2 border-dashed rounded-lg h-48">
              <MessageSquare className="h-10 w-10 mb-4" />
              <p>You have not submitted any complaints yet.</p>
              <p className="text-sm">Click "Raise New Complaint" to start.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
