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
import { publicComplaintData, PublicComplaint } from '@/lib/placeholder-data';
import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';

const getStatusVariant = (status: PublicComplaint['status']) => {
  switch (status) {
    case 'Submitted': return 'default';
    case 'Under Review': return 'secondary';
    case 'Assigned': return 'default';
    case 'Work In Progress': return 'secondary';
    case 'Completed': return 'outline';
    case 'Rejected': return 'destructive';
    case 'Delayed': return 'secondary';
    default: return 'default';
  }
};

const ComplaintCard = ({ complaint }: { complaint: PublicComplaint }) => {
  return (
    <Card>
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg">{complaint.category}</CardTitle>
          <Badge variant={getStatusVariant(complaint.status)}>{complaint.status}</Badge>
        </div>
        <CardDescription>Complaint ID: {complaint.id}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <p className="text-sm text-muted-foreground">{complaint.description}</p>
        <p className="text-xs text-muted-foreground pt-2">
          Submitted on: {format(new Date(complaint.submittedAt), 'PPP')}
        </p>
      </CardContent>
    </Card>
  );
};

export default function ComplaintsPage() {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Report a Problem in Your Water Supply</CardTitle>
          <CardDescription>
            Use this feature to notify officials about any issues you are facing.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button asChild className="w-full sm:w-auto">
            <Link href="/public/complaints/new">
              <PlusCircle className="mr-2 h-4 w-4" />
              Raise New Complaint
            </Link>
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold flex items-center gap-2">
          <MessageSquare className="h-5 w-5" />
          My Submitted Complaints
        </h2>
        {publicComplaintData.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {publicComplaintData.map((complaint) => (
              <ComplaintCard key={complaint.id} complaint={complaint} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            <p>You have not submitted any complaints yet.</p>
          </div>
        )}
      </div>
    </div>
  );
}
