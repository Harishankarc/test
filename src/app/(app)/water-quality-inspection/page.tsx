'use client';

import React, { useState } from 'react';
import { WaterQualityLogForm, WaterQualityFormData } from '@/components/dashboard/water-quality-log-form';
import { WaterQualityHistory } from '@/components/dashboard/water-quality-history';
import { Droplets } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';


export default function WaterQualityInspectionPage() {
    const { toast } = useToast();

    // This handler will now only show a confirmation toast.
    // It no longer needs to manage state to update the history table.
    const handleNewTest = (data: WaterQualityFormData) => {
        // In a real app, this data would be saved to a separate 'inspections' collection.
        // For now, we just acknowledge the submission.
        toast({
            title: "Inspection Logged",
            description: `Your water quality test for ${data.location} has been recorded.`,
        });
    };

  return (
    <div className="space-y-6">
        <Card>
             <CardHeader>
                <CardTitle className="flex items-center gap-2">
                <Droplets className="h-6 w-6 text-primary" />
                Water Quality Inspection
                </CardTitle>
                <CardDescription>
                Log special inspection results and review the recent history of tests logged by operators.
                </CardDescription>
            </CardHeader>
        </Card>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
            <div className="xl:col-span-1 space-y-6">
                 {/* The form for the GP Head to log their own inspection */}
                 <WaterQualityLogForm onFormSubmit={handleNewTest} />
            </div>
            <div className="xl:col-span-2 space-y-6">
                {/* The history component now only shows operator data (its initial state) */}
                <WaterQualityHistory mostRecentTest={null} />
            </div>
        </div>
    </div>
  );
}
