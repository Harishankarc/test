'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import { NewIssueForm } from '@/components/public/new-issue-form';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import type { PublicIssue } from '@/lib/placeholder-data';

export default function NewIssuePage() {
    const router = useRouter();
    const { toast } = useToast();

    const handleSubmit = (data: Omit<PublicIssue, 'id' | 'submittedAt' | 'status' | 'userId'>) => {
        console.log("New issue submitted:", data);
        toast({
            title: 'Issue Submitted Successfully',
            description: `Your report for "${data.title}" has been sent for review.`,
        });
        // In a real app, you'd save this data and then redirect.
        // For now, we just redirect back to the list.
        router.push('/issues');
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Create a New Issue</CardTitle>
        <CardDescription>
            Fill out the details below to report a civic issue.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Heads up!</AlertTitle>
            <AlertDescription>
                Your report will be sent to the Gram Panchayat head for approval and assignment to the concerned department.
            </AlertDescription>
        </Alert>
        <NewIssueForm onSubmit={handleSubmit} />
      </CardContent>
    </Card>
  );
}
