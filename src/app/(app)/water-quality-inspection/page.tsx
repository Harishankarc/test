
'use client';

import React, { useState } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { WaterQualityLogForm, WaterQualityFormData } from '@/components/dashboard/water-quality-log-form';
import { WaterQualityHistory } from '@/components/dashboard/water-quality-history';
import { WaterQualityAiAnalysis } from '@/components/dashboard/water-quality-ai-analysis';

export default function WaterQualityInspectionPage() {
    const [mostRecentTest, setMostRecentTest] = useState<WaterQualityFormData | null>(null);

    const handleNewTest = (data: WaterQualityFormData) => {
        setMostRecentTest(data);
    };

    return (
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
            <div className="xl:col-span-1 space-y-6">
                 <WaterQualityLogForm onFormSubmit={handleNewTest} />
            </div>
            <div className="xl:col-span-2 space-y-6">
                <WaterQualityHistory mostRecentTest={mostRecentTest} />
                <WaterQualityAiAnalysis />
            </div>
        </div>
    );
}
