'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { waterQualityHistoryData, WaterQualityReport } from '@/lib/placeholder-data';
import { format, formatDistanceToNow } from 'date-fns';
import { FlaskConical, User, Microscope } from 'lucide-react';
import { cn } from '@/lib/utils';


const statusConfig = {
    'Safe': { variant: 'secondary', icon: Microscope },
    'Warning': { variant: 'default', icon: AlertTriangle },
    'Unsafe': { variant: 'destructive', icon: AlertTriangle },
    'Pending Review': { variant: 'default', icon: Clock },
    'Action Taken': { variant: 'default', icon: Wrench },
    'Resolved': { variant: 'secondary', icon: CheckCircle },
} as const;

const typeConfig = {
    'Official Test': { icon: Microscope },
    'Citizen Report': { icon: User },
}

function ReportCard({ report }: { report: WaterQualityReport }) {
    const TypeIcon = typeConfig[report.type].icon;
    // @ts-ignore
    const StatusIcon = statusConfig[report.status]?.icon || HelpCircle;
    // @ts-ignore
    const statusVariant = statusConfig[report.status]?.variant || 'default';

    return (
        <Card className="w-full">
            <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-3">
                <div className="bg-primary/10 p-3 rounded-full border border-primary/20">
                    <TypeIcon className="h-5 w-5 text-primary" />
                </div>
                <div className="flex-1">
                    <div className="flex justify-between items-center">
                        <CardTitle className="text-base font-semibold">
                            {report.type === 'Citizen Report' ? report.citizenObservation?.category : 'Official Water Test'}
                        </CardTitle>
                        <Badge variant={statusVariant} className="flex items-center gap-1.5">
                            <StatusIcon className="h-3 w-3" />
                            {report.status}
                        </Badge>
                    </div>
                    <CardDescription>
                        {formatDistanceToNow(new Date(report.submittedAt), { addSuffix: true })} by {report.source}
                    </CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                {report.type === 'Citizen Report' && report.citizenObservation && (
                     <p className="text-sm text-muted-foreground italic">"{report.citizenObservation.description}"</p>
                )}
                {report.type === 'Official Test' && report.parameters && (
                    <div className="flex gap-4 text-sm pt-2">
                        {Object.entries(report.parameters).map(([key, value]) => (
                            <div key={key}>
                                <span className="text-muted-foreground">{key}: </span>
                                <span className="font-semibold">{value}</span>
                            </div>
                        ))}
                    </div>
                )}
            </CardContent>
        </Card>
    )
}


export function PublicWaterQualityHistory() {
    const [history] = React.useState<WaterQualityReport[]>(waterQualityHistoryData);

    return (
        <div className="space-y-4">
            {history.length === 0 ? (
                <div className="text-center py-12 text-muted-foreground">
                    <p>No recent water quality reports found.</p>
                </div>
            ) : (
                history.map(item => <ReportCard key={item.id} report={item} />)
            )}
        </div>
    )
}
