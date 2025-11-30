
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

export default function WaterQualityPage() {
    const [mostRecentTest, setMostRecentTest] = useState<WaterQualityFormData | null>(null);

    const handleNewTest = (data: WaterQualityFormData) => {
        setMostRecentTest(data);
    };

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <WaterQualityLogForm onFormSubmit={handleNewTest} />
                <WaterQualityHistory mostRecentTest={mostRecentTest} />
            </div>
            <div>
                <WaterQualityAiAnalysis />
            </div>
        </div>
    );
}
