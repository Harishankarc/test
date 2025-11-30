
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


export default function LeakageReportingPage() {
    const [reports, setReports] = useState<LeakageReport[]>(initialReports);
    const [isFormOpen, setIsFormOpen] = useState(false);
    const { user } = useFirebase();

    const handleAddReport = (newReportData: Omit<LeakageReport, 'id' | 'reportedAt' | 'operatorId' | 'operatorName' | 'status'>) => {
        const newReport: LeakageReport = {
            id: `LEAK-${Date.now()}`,
            ...newReportData,
            operatorId: user?.uid || 'OP-01',
            operatorName: user?.displayName || 'Ram Singh',
            status: 'Pending Approval',
            reportedAt: new Date().toISOString(),
        };
        setReports(prev => [newReport, ...prev]);
        setIsFormOpen(false);
    };

    const handleUpdateReport = (updatedReport: LeakageReport) => {
        setReports(prev => prev.map(r => r.id === updatedReport.id ? updatedReport : r));
    }

    return (
        <div className="space-y-6">
             <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Leakage Reports</CardTitle>
                        <CardDescription>Report and track pipeline leakages and damages.</CardDescription>
                    </div>
                    <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <PlusCircle className="mr-2 h-4 w-4" /> Report New Leakage
                            </Button>
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>Report a New Leak</DialogTitle>
                                <DialogDescription>
                                    Fill in the details below. Location will be captured automatically.
                                </DialogDescription>
                            </DialogHeader>
                            <LeakageReportForm onSubmit={handleAddReport} />
                        </DialogContent>
                    </Dialog>
                </CardHeader>
                <CardContent>
                    <LeakageReportList reports={reports} onUpdateReport={handleUpdateReport} />
                </CardContent>
            </Card>
        </div>
    );
}
