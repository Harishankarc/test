'use client';

import { NewComplaintForm } from '@/components/public/new-complaint-form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Info } from 'lucide-react';
import React from 'react';

export default function NewComplaintPage() {
    return (
        <div className="w-full max-w-2xl mx-auto">
            <Card>
                <CardHeader>
                    <CardTitle>Create a New Complaint</CardTitle>
                    <CardDescription>Fill out the details below to report an issue.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Alert className="mb-6">
                        <Info className="h-4 w-4" />
                        <AlertTitle>Heads up!</AlertTitle>
                        <AlertDescription>
                            Your report will be sent to the Gram Panchayat head for approval and assignment.
                        </AlertDescription>
                    </Alert>
                    <NewComplaintForm />
                </CardContent>
            </Card>
        </div>
    );
}
