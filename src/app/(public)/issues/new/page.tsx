'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import { NewIssueForm } from '@/components/public/new-issue-form';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function NewIssuePage() {
    const router = useRouter();
    const { toast } = useToast();

    const handleSubmit = () => {
        toast({
            title: 'Issue Submitted Successfully',
            description: `Your report has been sent for review.`,
        });
        router.push('/issues');
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Report a New Issue</CardTitle>
        <CardDescription>
            Fill out the details below. Your report will be sent to the Gram Panchayat.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <NewIssueForm onSubmit={handleSubmit} />
      </CardContent>
    </Card>
  );
}

    