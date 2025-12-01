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

    // This page now only needs to display the list. The detail page will handle updates.
    
    // For the engineer, we only show reports that need verification or have been sent for rework.
    const reportsForVerification = reports.filter(r => r.status === 'Resolved' || r_status === 'Rework');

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
                    <LeakageApprovalList reports={reportsForVerification} />
                </CardContent>
            </Card>
        </div>
    );
}
