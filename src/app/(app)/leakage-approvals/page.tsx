
'use client';

import React, { useState } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { LeakageReportList, LeakageReport } from '@/components/dashboard/leakage-report-list';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { LeakageReportForm } from '@/components/dashboard/leakage-report-form';
import { leakageReports as initialReports } from '@/lib/placeholder-data';
import { useFirebase } from '@/firebase';


export default function LeakageApprovalsPage() {
    const [reports, setReports] = useState<LeakageReport[]>(initialReports);
    const { user } = useFirebase();

    const handleUpdateReport = (updatedReport: LeakageReport) => {
        setReports(prev => prev.map(r => r.id === updatedReport.id ? updatedReport : r));
    }

    return (
        <div className="space-y-6">
             <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Leakage Approvals</CardTitle>
                        <CardDescription>Review and approve leakage reports from operators.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <LeakageReportList reports={reports} onUpdateReport={handleUpdateReport} />
                </CardContent>
            </Card>
        </div>
    );
}
