'use client';

import React, { useState } from 'react';
import { WaterQualityLogForm, WaterQualityFormData } from '@/components/dashboard/water-quality-log-form';
import { WaterQualityHistory } from '@/components/dashboard/water-quality-history';
import { Droplets } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';


export default function WaterQualityInspectionPage() {
    const [mostRecentTest, setMostRecentTest] = useState<WaterQualityFormData | null>(null);

    const handleNewTest = (data: WaterQualityFormData) => {
        setMostRecentTest(data);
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
                Log new field test kit (FTK) results and review historical water quality data from all villages.
                </CardDescription>
            </CardHeader>
        </Card>
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
            <div className="xl:col-span-1 space-y-6">
                 <WaterQualityLogForm onFormSubmit={handleNewTest} />
            </div>
            <div className="xl:col-span-2 space-y-6">
                <WaterQualityHistory mostRecentTest={mostRecentTest} />
            </div>
        </div>
    </div>
  );
}
