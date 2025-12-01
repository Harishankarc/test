'use client';

import React from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { waterQualityHistoryData, WaterQualityReport } from '@/lib/placeholder-data';
import { Badge } from '../ui/badge';
import { formatDistanceToNow } from 'date-fns';
import { Microscope, AlertTriangle, Clock, Wrench, CheckCircle2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';

const statusConfig = {
    'Safe': { variant: 'secondary', icon: Microscope },
    'Warning': { variant: 'default', icon: AlertTriangle },
    'Unsafe': { variant: 'destructive', icon: AlertTriangle },
    'Pending Review': { variant: 'default', icon: Clock },
    'Action Taken': { variant: 'default', icon: Wrench },
    'Resolved': { variant: 'secondary', icon: CheckCircle2 },
} as const;

export function PublicWaterQualityHistory() {

    const getStatusConfig = (status: WaterQualityReport['status']) => {
        return statusConfig[status] || statusConfig['Pending Review'];
    };
    
    return (
        <Table>
            <TableHeader>
                <TableRow>
                    <TableHead>Source</TableHead>
                    <TableHead>Details</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {waterQualityHistoryData.map((report) => {
                    const config = getStatusConfig(report.status);
                    const Icon = config.icon;
                    return (
                        <TableRow key={report.id}>
                            <TableCell className="font-medium">{report.source}</TableCell>
                            <TableCell>
                                {report.type === 'Official Test' ? (
                                    <div className="text-xs space-y-1">
                                        {report.parameters && Object.entries(report.parameters).map(([key, value]) => (
                                            <div key={key}>
                                                <span className="text-muted-foreground">{key}: </span>
                                                <span>{value}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div>
                                        <p className="font-semibold">{report.citizenObservation?.category}</p>
                                        <p className="text-xs text-muted-foreground">{report.citizenObservation?.description}</p>
                                    </div>
                                )}
                            </TableCell>
                            <TableCell>
                                <Badge variant={config.variant} className="flex items-center gap-1.5 whitespace-nowrap w-fit">
                                    <Icon className="h-3.5 w-3.5" />
                                    {report.status}
                                </Badge>
                            </TableCell>
                            <TableCell className="text-xs text-muted-foreground">
                                {formatDistanceToNow(new Date(report.submittedAt), { addSuffix: true })}
                            </TableCell>
                        </TableRow>
                    )
                })}
            </TableBody>
        </Table>
    );
}