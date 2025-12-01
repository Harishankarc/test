
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { NewComplaintForm } from '@/components/public/new-complaint-form';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

export default function NewPublicComplaintPage() {
    const { toast } = useToast();
    const router = useRouter();

    const handleSubmit = () => {
        toast({
            title: 'Complaint Submitted!',
            description: 'Your complaint has been sent to the Gram Panchayat for review. Complaint ID: C-12345',
        });
        router.push('/public/complaints');
    }

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/public/complaints">
                                <ArrowLeft className="h-4 w-4" />
                            </Link>
                        </Button>
                        <div>
                            <CardTitle>Create a New Complaint</CardTitle>
                            <CardDescription>
                                Your report will be sent to the Gram Panchayat head for approval and assignment.
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent>
                    <NewComplaintForm onSubmit={handleSubmit} />
                </CardContent>
            </Card>
        </div>
    );
}
