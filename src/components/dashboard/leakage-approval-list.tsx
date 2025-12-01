
'use client';

import React, { useState } from 'react';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    CardFooter,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { format, formatDistanceToNow } from 'date-fns';
import { Clock, CheckCircle, XCircle, Play, AlertTriangle, MessageSquare, Repeat, Check, Wrench, Star, ThumbsUp, ThumbsDown } from 'lucide-react';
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
  verifiedAt?: string;
  engineerComments?: string;
}

const statusConfig = {
    'Pending Approval': { variant: 'default', icon: Clock, label: 'Pending Approval' },
    'Approved': { variant: 'secondary', icon: CheckCircle, label: 'Approved' },
    'Rejected': { variant: 'destructive', icon: XCircle, label: 'Rejected' },
    'In Progress': { variant: 'default', icon: Play, label: 'Repair In Progress' },
    'Resolved': { variant: 'default', icon: Wrench, label: 'Pending Verification' },
    'Closed': { variant: 'outline', icon: CheckCircle, label: 'Verified & Closed' },
    'Rework': { variant: 'destructive', icon: Repeat, label: 'Rework Required' },
} as const;


function ApprovalCard({ report, onUpdateReport }: { report: LeakageReport; onUpdateReport: (report: LeakageReport) => void; }) {
    const [rejectionReason, setRejectionReason] = React.useState('');
    const config = statusConfig[report.status];
    const isDelayed = report.status === 'Pending Approval' && (new Date().getTime() - new Date(report.reportedAt).getTime()) > 30 * 60 * 1000;
    
    const handleApprove = () => {
         onUpdateReport({ ...report, status: 'Closed', verifiedAt: new Date().toISOString() });
    }

    const handleReject = () => {
        if (!rejectionReason) return; // Basic validation
        onUpdateReport({ ...report, status: 'Rework', rejectionReason: rejectionReason, verifiedAt: new Date().toISOString() });
    }

    return (
        <Card className={cn("overflow-hidden flex flex-col", isDelayed && "border-yellow-500")}>
            <CardHeader className="p-4 bg-muted/50">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-base">{report.manualLocationDescription}</CardTitle>
                        <CardDescription>Submitted by {report.operatorName}</CardDescription>
                         <CardDescription>Reported {formatDistanceToNow(new Date(report.reportedAt), { addSuffix: true })}</CardDescription>
                    </div>
                    <Badge variant={config.variant} className="flex items-center gap-1.5 whitespace-nowrap">
                        <config.icon className="h-3.5 w-3.5" />
                        {isDelayed ? 'Delayed' : config.label}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="p-4 space-y-3 flex-1">
                <div className="text-sm space-y-1">
                    <p><span className="font-semibold">Type:</span> {report.leakType}</p>
                    <p><span className="font-semibold">Description:</span> {report.description}</p>
                    {report.status === 'Rework' && <p className="text-destructive"><span className="font-semibold">Engineer Comments:</span> {report.rejectionReason}</p>}
                </div>
            </CardContent>
            <CardFooter className="p-0 flex flex-col items-stretch">
                <Separator />
                <div className="p-4 bg-purple-500/10 flex flex-col sm:flex-row gap-2 justify-between items-center">
                    <p className="text-xs font-semibold text-purple-700 flex items-center gap-1"><CheckSquare className="h-3 w-3"/> ENGINEER ACTIONS</p>
                    {report.status === 'Resolved' && (
                        <div className="flex gap-2">
                             <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="destructive"><ThumbsDown className="mr-2 h-4 w-4"/> Reject</Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Reject Task Completion</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Please provide a clear reason for rejection. This will be sent back to the operator for rework.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <div className="py-4">
                                        <Label htmlFor="rejection-reason" className="text-right mb-2 block">
                                            Rejection Reason
                                        </Label>
                                        <Input
                                            id="rejection-reason"
                                            value={rejectionReason}
                                            onChange={(e) => setRejectionReason(e.target.value)}
                                            placeholder="e.g., 'Work not completed satisfactorily.'"
                                        />
                                    </div>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={handleReject} disabled={!rejectionReason}>Submit Rejection</AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                            <Button size="sm" variant="secondary" onClick={handleApprove}><ThumbsUp className="mr-2 h-4 w-4"/>Approve</Button>
                            <Button size="sm" variant="outline"><Star className="mr-2 h-4 w-4"/> Rate</Button>
                        </div>
                    )}
                     {
                        !['Resolved'].includes(report.status) && (
                            <p className="text-xs text-muted-foreground">Awaiting operator submission.</p>
                        )
                    }
                </div>
            </CardFooter>
        </Card>
    );
}

export function LeakageApprovalList({ reports, onUpdateReport }: { reports: LeakageReport[]; onUpdateReport: (report: LeakageReport) => void; }) {
    if (reports.length === 0) {
        return (
            <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground" />
                <p className="mt-4 text-sm font-medium text-muted-foreground">No tasks are currently pending verification.</p>
                <p className="text-xs text-muted-foreground">Completed tasks from operators will appear here.</p>
            </div>
        );
    }
    
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reports.map((report) => <ApprovalCard key={report.id} report={report} onUpdateReport={onUpdateReport} />)}
        </div>
    )
}
