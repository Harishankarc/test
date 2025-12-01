'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { WaterQualityReportForm } from '@/components/public/water-quality-report-form';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';

export default function ReportWaterQualityPage() {
    const router = useRouter();
    const { toast } = useToast();

    const handleSubmit = () => {
        toast({
            title: 'Observation Submitted',
            description: `Your report has been sent to the Gram Panchayat for review.`,
        });
        router.push('/water-quality');
    }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Report a Water Quality Observation</CardTitle>
        <CardDescription>
            Fill out the details below. Your report will help identify potential issues quickly.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <WaterQualityReportForm onSubmit={handleSubmit} />
      </CardContent>
    </Card>
  );
}
