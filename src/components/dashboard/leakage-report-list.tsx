
'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from '@/components/ui/button';
import { format, formatDistanceToNow } from 'date-fns';
import { Clock, CheckCircle, XCircle, Play, AlertTriangle, MessageSquare, Repeat, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../ui/alert-dialog';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Separator } from '../ui/separator';

export interface LeakageReport {
  id: string;
  operatorId: string;
  operatorName: string;
  location: {
    latitude: number;
    longitude: number;
  };
  manualLocationDescription: string;
  leakType: 'Minor' | 'Major' | 'Burst';
  description: string;
  mediaUrls: string[];
  status: 'Pending Approval' | 'Approved' | 'Rejected' | 'In Progress' | 'Resolved' | 'Closed' | 'Rework';
  reportedAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  repairStartedAt?: string;
  repairEndedAt?: string;
}

const statusConfig = {
    'Pending Approval': { variant: 'default', icon: Clock, label: 'Pending Approval' },
    'Approved': { variant: 'secondary', icon: CheckCircle, label: 'Approved' },
    'Rejected': { variant: 'destructive', icon: XCircle, label: 'Rejected' },
    'In Progress': { variant: 'default', icon: Play, label: 'Repair In Progress' },
    'Resolved': { variant: 'secondary', icon: Check, label: 'Resolved - Pending Verification' },
    'Closed': { variant: 'outline', icon: CheckCircle, label: 'Closed' },
    'Rework': { variant: 'destructive', icon: Repeat, label: 'Rework Required' },
} as const;


function Timer({ startTime }: { startTime: string }) {
    const [duration, setDuration] = useState('');

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            const start = new Date(startTime);
            const diffSeconds = Math.floor((now.getTime() - start.getTime()) / 1000);
            const h = Math.floor(diffSeconds / 3600).toString().padStart(2, '0');
            const m = Math.floor((diffSeconds % 3600) / 60).toString().padStart(2, '0');
            const s = Math.floor(diffSeconds % 60).toString().padStart(2, '0');
            setDuration(`${h}:${m}:${s}`);
        }, 1000);
        return () => clearInterval(interval);
    }, [startTime]);

    return <p className="text-sm font-mono text-primary">{duration}</p>;
}


const LeakCard = ({ report, onUpdateReport }: { report: LeakageReport; onUpdateReport: (report: LeakageReport) => void; }) => {
    const [rejectionReason, setRejectionReason] = useState('');
    const config = statusConfig[report.status];
    const isDelayed = report.status === 'Pending Approval' && (new Date().getTime() - new Date(report.reportedAt).getTime()) > 30 * 60 * 1000;
    
    // Gram Panchayat Actions
    const handleApprove = () => {
        onUpdateReport({ ...report, status: 'Approved', approvedAt: new Date().toISOString() });
    };

    const handleReject = () => {
        onUpdateReport({ ...report, status: 'Rejected', rejectionReason: rejectionReason || 'No reason provided.', rejectedAt: new Date().toISOString() });
    };
    
    const handleClose = () => {
        onUpdateReport({ ...report, status: 'Closed' });
    }

    const handleRework = () => {
        onUpdateReport({ ...report, status: 'Rework' });
    }

    // Operator Actions
    const handleStartTask = () => {
        onUpdateReport({ ...report, status: 'In Progress', repairStartedAt: new Date().toISOString() });
    }
    const handleEndTask = () => {
        onUpdateReport({ ...report, status: 'Resolved', repairEndedAt: new Date().toISOString() });
    }

    return (
        <Card className={cn("overflow-hidden flex flex-col", isDelayed && "border-yellow-500")}>
            <CardHeader className="p-4 bg-muted/50">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-base">{report.manualLocationDescription}</CardTitle>
                        <CardDescription>Reported {formatDistanceToNow(new Date(report.reportedAt), { addSuffix: true })}</CardDescription>
                    </div>
                    <Badge variant={config.variant} className="flex items-center gap-1.5 whitespace-nowrap">
                        <config.icon className="h-3.5 w-3.5" />
                        {isDelayed ? 'Delayed Approval' : config.label}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="p-4 space-y-3 flex-1">
                <div className="text-sm space-y-1">
                    <p><span className="font-semibold">Type:</span> {report.leakType}</p>
                    <p><span className="font-semibold">Description:</span> {report.description}</p>
                    {report.status === 'Rejected' && <p className="text-destructive"><span className="font-semibold">Reason:</span> {report.rejectionReason}</p>}
                </div>
                 {report.status === 'In Progress' && report.repairStartedAt && (
                    <div className="bg-primary/10 p-2 rounded-md text-center">
                        <p className="text-xs font-semibold text-primary">REPAIR IN PROGRESS</p>
                        <Timer startTime={report.repairStartedAt} />
                    </div>
                )}
            </CardContent>
            <CardFooter className="p-0 flex flex-col items-stretch">
                {/* Operator Actions section - Conditionally rendered based on status */}
                {['Approved', 'In Progress', 'Rework'].includes(report.status) && (
                    <div className="p-4 bg-blue-500/10 flex justify-end items-center">
                        {(report.status === 'Approved' || report.status === 'Rework') && <Button size="sm" onClick={handleStartTask}><Play className="mr-2 h-4 w-4"/>Start Task</Button>}
                        {report.status === 'In Progress' && <Button size="sm" onClick={handleEndTask}><Check className="mr-2 h-4 w-4"/>End Task</Button>}
                    </div>
                )}
                
                {/* Gram Panchayat Actions section - Conditionally rendered based on status */}
                {['Pending Approval', 'Resolved'].includes(report.status) && (
                    <>
                        <Separator />
                        <div className="p-4 flex flex-col sm:flex-row gap-2 justify-between items-center">
                            <p className="text-xs font-semibold text-gray-500">GRAM PANCHAYAT ACTION</p>
                            {report.status === 'Pending Approval' && (
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" onClick={handleApprove}>Approve</Button>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild>
                                            <Button size="sm" variant="destructive">Reject</Button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader><AlertDialogTitle>Reject Leak Report?</AlertDialogTitle><AlertDialogDescription>Please provide a reason for rejection. This will be sent to the operator.</AlertDialogDescription></AlertDialogHeader>
                                            <div className="space-y-2">
                                                <Label htmlFor="rejection-reason">Reason</Label>
                                                <Input id="rejection-reason" value={rejectionReason} onChange={(e) => setRejectionReason(e.target.value)} placeholder="e.g., Duplicate report" />
                                            </div>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={handleReject}>Confirm Rejection</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            )}
                            {report.status === 'Resolved' && (
                                 <div className="flex gap-2">
                                    <Button size="sm" variant="outline" onClick={handleClose}>Mark as Closed</Button>
                                    <Button size="sm" variant="destructive" onClick={handleRework}>Request Rework</Button>
                                 </div>
                            )}
                        </div>
                    </>
                )}
            </CardFooter>
        </Card>
    );
}

export function LeakageReportList({ reports, onUpdateReport }: { reports: LeakageReport[]; onUpdateReport: (report: LeakageReport) => void; }) {
    if (reports.length === 0) {
        return (
            <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-sm font-medium text-muted-foreground">No leakage reports found.</p>
                <p className="text-xs text-muted-foreground">Click "Report New Leakage" to get started.</p>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.map((report) => <LeakCard key={report.id} report={report} onUpdateReport={onUpdateReport} />)}
        </div>
    )
}

    