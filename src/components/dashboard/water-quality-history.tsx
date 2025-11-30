
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import type { WaterQualityFormData } from './water-quality-log-form';

type HistoryItem = WaterQualityFormData & {
    date: string;
    status: 'Safe' | 'Warning' | 'Unsafe';
};

const initialHistory: HistoryItem[] = [
    { date: '2024-07-29 10:00', location: 'Main Tank', ph: 7.4, turbidity: 0.8, residualChlorine: 0.6, totalHardness: 180, alkalinity: 150, chloride: 100, iron: 0.1, nitrate: 10, fluoride: 0.8, h2s: 'negative', status: 'Safe' },
    { date: '2024-07-29 08:00', location: 'Hamlet 1 Tap', ph: 7.3, turbidity: 0.9, residualChlorine: 0.5, totalHardness: 185, alkalinity: 155, chloride: 105, iron: 0.1, nitrate: 12, fluoride: 0.8, h2s: 'negative', status: 'Safe' },
    { date: '2024-07-28 18:00', location: 'River Intake', ph: 6.8, turbidity: 2.5, residualChlorine: 0.2, totalHardness: 310, alkalinity: 280, chloride: 150, iron: 0.4, nitrate: 25, fluoride: 0.7, tds: 310, arsenic: 0.008, h2s: 'negative', status: 'Warning' },
    { date: '2024-07-28 10:00', location: 'Main Tank', ph: 7.5, turbidity: 0.7, residualChlorine: 0.7, totalHardness: 170, alkalinity: 140, chloride: 90, iron: 0.1, nitrate: 9, fluoride: 0.9, h2s: 'negative', status: 'Safe' },
];

const standards = {
    ph: { acceptable: (v: number) => v >= 6.5 && v <= 8.5, permissible: (v: number) => true },
    turbidity: { acceptable: (v: number) => v <= 1, permissible: (v: number) => v <= 5 },
    totalHardness: { acceptable: (v: number) => v <= 200, permissible: (v: number) => v <= 600 },
    alkalinity: { acceptable: (v: number) => v <= 200, permissible: (v: number) => v <= 600 },
    chloride: { acceptable: (v: number) => v <= 250, permissible: (v: number) => v <= 1000 },
    residualChlorine: { acceptable: (v: number) => v >= 0.2 && v <= 1.0, permissible: (v: number) => v >= 0.2 },
    iron: { acceptable: (v: number) => v <= 0.3, permissible: (v: number) => v <= 0.3 },
    nitrate: { acceptable: (v: number) => v <= 45, permissible: (v: number) => v <= 45 },
    fluoride: { acceptable: (v: number) => v >= 0.6 && v <= 1.5, permissible: (v: number) => v >= 0.6 && v <= 1.5 },
    tds: { acceptable: (v: number) => v <= 500, permissible: (v: number) => v <= 2000 },
    arsenic: { acceptable: (v: number) => v <= 0.01, permissible: (v: number) => v <= 0.01 },
};

const evaluateWaterQuality = (data: WaterQualityFormData): 'Safe' | 'Warning' | 'Unsafe' => {
    let status: 'Safe' | 'Warning' | 'Unsafe' = "Safe";
    if (data.h2s === 'positive') return "Unsafe";

    for (const key in standards) {
        const paramKey = key as keyof typeof standards;
        const value = data[paramKey as keyof WaterQualityFormData];
        if (value === undefined || value === null) continue;

        const { permissible, acceptable } = standards[paramKey];
        if (!permissible(value as number)) return "Unsafe";
        if (!acceptable(value as number)) status = "Warning";
    }
    return status;
};

export function WaterQualityHistory({ mostRecentTest }: { mostRecentTest: WaterQualityFormData | null }) {
    const [history, setHistory] = useState<HistoryItem[]>(initialHistory);

    useEffect(() => {
        if (mostRecentTest) {
            const newEntry: HistoryItem = {
                ...mostRecentTest,
                date: new Date().toLocaleString(),
                status: evaluateWaterQuality(mostRecentTest),
            };
            setHistory(prev => [newEntry, ...prev]);
        }
    }, [mostRecentTest]);

    const getStatusVariant = (status: 'Safe' | 'Warning' | 'Unsafe') => {
        switch (status) {
            case 'Safe': return 'secondary';
            case 'Warning': return 'default';
            case 'Unsafe': return 'destructive';
            default: return 'secondary';
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Recent Test History</CardTitle>
                <CardDescription>Last 10 water quality test results.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date & Time</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>pH</TableHead>
                            <TableHead>Turbidity</TableHead>
                            <TableHead>Status</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {history.slice(0, 10).map((item, index) => (
                            <TableRow key={index}>
                                <TableCell className="text-xs">{item.date}</TableCell>
                                <TableCell>{item.location}</TableCell>
                                <TableCell>{item.ph}</TableCell>
                                <TableCell>{item.turbidity}</TableCell>
                                <TableCell>
                                    <Badge variant={getStatusVariant(item.status)}>{item.status}</Badge>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
