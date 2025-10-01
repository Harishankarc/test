
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { maintenanceTaskData as initialMaintenanceTaskData, MaintenanceTask } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { LogComplaintForm } from '@/components/dashboard/log-complaint-form';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger } from '@/components/ui/dialog';

const statusVariant = {
  'Todo': 'secondary',
  'In Progress': 'default',
  'Done': 'outline',
} as const;

const priorityVariant = {
    'High': 'destructive',
    'Medium': 'default',
    'Low': 'secondary',
} as const;

export default function MaintenancePage() {
    const [maintenanceTaskData, setMaintenanceTaskData] = useState<MaintenanceTask[]>(initialMaintenanceTaskData);
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const statuses = ['Todo', 'In Progress', 'Done'] as const;

    const handleAddTask = (newTask: Omit<MaintenanceTask, 'id' | 'reportedOn' | 'status'>) => {
        const newId = `MNT-${Math.floor(Math.random() * 1000) + 105}`;
        const reportedOn = new Date().toISOString().split('T')[0];

        setMaintenanceTaskData(prevTasks => [
            ...prevTasks,
            { ...newTask, id: newId, reportedOn, status: 'Todo' }
        ]);
        setIsDialogOpen(false);
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-bold font-headline">Repairs & Maintenance</h1>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <PlusCircle className="mr-2 h-4 w-4" /> Log Complaint
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Log a New Complaint or Task</DialogTitle>
                            <DialogDescription>
                                Fill out the form below to report an issue or create a new maintenance task.
                            </DialogDescription>
                        </DialogHeader>
                        <LogComplaintForm onSubmit={handleAddTask} />
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                {statuses.map(status => (
                    <div key={status} className="space-y-4">
                        <h2 className="text-lg font-semibold px-1">{status} ({maintenanceTaskData.filter(t => t.status === status).length})</h2>
                        <div className="space-y-4 rounded-lg bg-secondary/50 p-2 min-h-[200px]">
                            {maintenanceTaskData.filter(t => t.status === status).map(task => (
                                <Card key={task.id}>
                                    <CardHeader className="p-4">
                                        <div className="flex justify-between items-start">
                                            <CardTitle className="text-base">{task.title}</CardTitle>
                                            <Badge variant={priorityVariant[task.priority]}>{task.priority}</Badge>
                                        </div>
                                        <CardDescription>{task.area}</CardDescription>
                                    </CardHeader>
                                    <CardContent className="p-4 pt-0 text-xs text-muted-foreground">
                                        <p>Assigned to: {task.assignedTo}</p>
                                        <p>Reported on: {task.reportedOn}</p>
                                    </CardContent>
                                </Card>
                            ))}
                            {maintenanceTaskData.filter(t => t.status === status).length === 0 && (
                                <div className="text-center text-sm text-muted-foreground p-4 h-full flex items-center justify-center">
                                    <p>No tasks in this column.</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
