'use client';

import React, { useState } from 'react';
import { WaterQualityLogForm, WaterQualityFormData } from '@/components/dashboard/water-quality-log-form';
import { WaterQualityHistory } from '@/components/dashboard/water-quality-history';
import { Droplets, History } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';

type InspectionHistoryItem = WaterQualityFormData & {
    date: string;
    status: 'Safe' | 'Warning' | 'Unsafe';
};

const evaluateWaterQuality = (data: WaterQualityFormData): 'Safe' | 'Warning' | 'Unsafe' => {
    const standards = {
        ph: { acceptable: (v: number) => v >= 6.5 && v <= 8.5, permissible: (v: number) => true },
        turbidity: { acceptable: (v: number) => v <= 1, permissible: (v: number) => v <= 5 },
        totalHardness: { acceptable: (v: number) => v <= 200, permissible: (v: number) => v <= 600 },
        residualChlorine: { acceptable: (v: number) => v >= 0.2, permissible: (v: number) => true },
    };
    if (data.h2s === 'positive') return "Unsafe";
    for (const key in standards) {
        const paramKey = key as keyof typeof standards;
        const value = data[paramKey as keyof WaterQualityFormData];
        if (value === undefined || value === null) continue;
        if (!standards[paramKey].permissible(value as number)) return "Unsafe";
        if (!standards[paramKey].acceptable(value as number)) return "Warning";
    }
    return "Safe";
};


export default function WaterQualityInspectionPage() {
    const { toast } = useToast();
    const [inspectionHistory, setInspectionHistory] = useState<InspectionHistoryItem[]>([]);

    const getStatusVariant = (status: 'Safe' | 'Warning' | 'Unsafe') => {
        switch (status) {
            case 'Safe': return 'secondary';
            case 'Warning': return 'default';
            case 'Unsafe': return 'destructive';
            default: return 'secondary';
        }
    }

    const handleNewTest = (data: WaterQualityFormData) => {
        const newInspection: InspectionHistoryItem = {
            ...data,
            date: new Date().toLocaleString(),
            status: evaluateWaterQuality(data),
        }
        setInspectionHistory(prev => [newInspection, ...prev]);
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
                 <WaterQualityLogForm onFormSubmit={handleNewTest} />

                 {inspectionHistory.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <History className="h-5 w-5" />
                                My Inspection History
                            </CardTitle>
                            <CardDescription>A log of your personal inspection results.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <Table>
                                <TableHeader>
                                    <TableRow>
                                        <TableHead>Date</TableHead>
                                        <TableHead>Location</TableHead>
                                        <TableHead>Status</TableHead>
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {inspectionHistory.slice(0, 5).map((item, index) => (
                                        <TableRow key={index}>
                                            <TableCell className="text-xs">{item.date}</TableCell>
                                            <TableCell>{item.location}</TableCell>
                                            <TableCell>
                                                <Badge variant={getStatusVariant(item.status)}>{item.status}</Badge>
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </CardContent>
                    </Card>
                 )}
            </div>
            <div className="xl:col-span-2 space-y-6">
                <WaterQualityHistory mostRecentTest={null} />
            </div>
        </div>
    </div>
  );
}
