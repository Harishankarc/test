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
import { ArrowLeft } from 'lucide-react';
import { NewComplaintForm } from '@/components/public/new-complaint-form';
import Link from 'next/link';

export default function NewComplaintPage() {
  const handleSubmit = (data: any) => {
    // In a real app, this would submit to the backend.
    // For now, we'll just log it and redirect.
    console.log('New Complaint Submitted:', data);
    // You would typically redirect to a confirmation page or the main complaints list
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader className="flex-row items-center gap-4 border-b pb-4">
          <Button asChild variant="outline" size="icon">
            <Link href="/public/complaints">
              <ArrowLeft className="h-4 w-4" />
              <span className="sr-only">Back to complaints</span>
            </Link>
          </Button>
          <div>
            <CardTitle>Create a New Complaint</CardTitle>
            <CardDescription>
              Your report will be sent to the Gram Panchayat head for approval.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-4 md:p-6">
          <NewComplaintForm onSubmit={handleSubmit} />
        </CardContent>
      </Card>
    </div>
  );
}
