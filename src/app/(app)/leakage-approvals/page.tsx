
'use client';

import React, { useState } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { LeakageApprovalList, LeakageReport } from '@/components/dashboard/leakage-approval-list';
import { leakageReports as initialReports } from '@/lib/placeholder-data';
import { useFirebase } from '@/firebase';


export default function LeakageApprovalsPage() {
    const [reports, setReports] = useState<LeakageReport[]>(initialReports);
    const { user } = useFirebase();

    const handleUpdateReport = (updatedReport: LeakageReport) => {
        setReports(prev => prev.map(r => r.id === updatedReport.id ? updatedReport : r));
    }
    
    // For the engineer, we only show reports that need verification
    const reportsForVerification = reports.filter(r => r.status === 'Resolved' || r.status === 'Rework');

    return (
        <div className="space-y-6">
             <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Work Verification Dashboard</CardTitle>
                        <CardDescription>Review and verify completed tasks submitted by operators.</CardDescription>
                    </div>
                </CardHeader>
                <CardContent>
                    <LeakageApprovalList reports={reportsForVerification} onUpdateReport={handleUpdateReport} />
                </CardContent>
            </Card>
        </div>
    );
}
