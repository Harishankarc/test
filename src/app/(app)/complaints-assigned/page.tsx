
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { maintenanceTaskData, MaintenanceTask } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { ClipboardList } from 'lucide-react';
import { useFirebase } from '@/firebase';

const priorityVariant = {
    'High': 'destructive',
    'Medium': 'default',
    'Low': 'secondary',
} as const;

export default function ComplaintsAssignedPage() {
    // In a real app, you would fetch this name or ID dynamically
    const currentOperatorName = 'Ram Singh';
    
    const assignedTasks = maintenanceTaskData.filter(task => task.assignedTo === currentOperatorName);

    return (
        <div className="space-y-6">
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <ClipboardList className="h-6 w-6 text-primary" />
                        My Assigned Complaints
                    </CardTitle>
                    <CardDescription>A list of all maintenance tasks and complaints assigned to you.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {assignedTasks.length > 0 ? (
                        assignedTasks.map(task => (
                            <Card key={task.id} className="grid grid-cols-[1fr_auto] items-start gap-4 p-4">
                                <div className="space-y-1">
                                    <p className="font-semibold">{task.title}</p>
                                    <p className="text-sm text-muted-foreground">{task.area}</p>
                                    <p className="text-xs text-muted-foreground">Reported on: {task.reportedOn}</p>
                                </div>
                                <div className="flex flex-col items-end gap-2">
                                     <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
                                     <Badge variant={task.status === 'In Progress' ? 'default' : 'secondary'}>{task.status}</Badge>
                                </div>
                            </Card>
                        ))
                    ) : (
                        <div className="text-center text-muted-foreground py-12">
                            <p>You have no complaints assigned to you.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
