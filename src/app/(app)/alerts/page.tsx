
'use client';

import React, { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { alertData as initialAlertData, Alert } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { Siren, Droplets, Power, Waves, Filter, ArrowUpDown, ChevronDown } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuCheckboxItem } from "@/components/ui/dropdown-menu";
import { formatDistanceToNow } from 'date-fns';

const alertIcons: { [key: string]: React.ElementType } = {
    'Leakage': Waves,
    'Water Quality': Droplets,
    'Pump Fault': Power,
}

const priorityVariant: { [key: string]: 'destructive' | 'default' | 'secondary' } = {
    'High': 'destructive',
    'Medium': 'default',
    'Low': 'secondary',
} as const;

const statusVariant: { [key: string]: 'destructive' | 'default' | 'secondary' | 'outline' } = {
    'Open': 'default',
    'Assigned': 'secondary',
    'In Progress': 'secondary',
    'Resolved': 'outline',
} as const;

type SortKey = 'priority' | 'timestamp' | 'status';
type SortDirection = 'asc' | 'desc';

export default function AlertsPage() {
    const [alerts, setAlerts] = useState<Alert[]>(initialAlertData);
    const [sortConfig, setSortConfig] = useState<{ key: SortKey, direction: SortDirection }>({ key: 'priority', direction: 'asc' });
    
    const [priorityFilter, setPriorityFilter] = useState<Set<string>>(new Set());
    const [statusFilter, setStatusFilter] = useState<Set<string>>(new Set());

    const priorities = ['High', 'Medium', 'Low'];
    const statuses = ['Open', 'Assigned', 'Resolved'];

    const handlePriorityFilterChange = (priority: string) => {
        setPriorityFilter(prev => {
            const next = new Set(prev);
            if (next.has(priority)) {
                next.delete(priority);
            } else {
                next.add(priority);
            }
            return next;
        });
    };
    
    const handleStatusFilterChange = (status: string) => {
        setStatusFilter(prev => {
            const next = new Set(prev);
            if (next.has(status)) {
                next.delete(status);
            } else {
                next.add(status);
            }
            return next;
        });
    };

    const filteredAlerts = useMemo(() => {
        return alerts.filter(alert => {
            const priorityMatch = priorityFilter.size === 0 || priorityFilter.has(alert.priority);
            const statusMatch = statusFilter.size === 0 || statusFilter.has(alert.status);
            return priorityMatch && statusMatch;
        });
    }, [alerts, priorityFilter, statusFilter]);

    const sortedAlerts = useMemo(() => {
        const sortableItems = [...filteredAlerts];
        sortableItems.sort((a, b) => {
            if (sortConfig.key === 'priority') {
                const priorityOrder = { 'High': 1, 'Medium': 2, 'Low': 3 };
                return sortConfig.direction === 'asc' 
                    ? priorityOrder[a.priority] - priorityOrder[b.priority]
                    : priorityOrder[b.priority] - priorityOrder[a.priority];
            }
            if (sortConfig.key === 'timestamp') {
                 return sortConfig.direction === 'asc'
                    ? new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
                    : new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
            }
            // Add other sorting logic if needed
            return 0;
        });
        return sortableItems;
    }, [filteredAlerts, sortConfig]);

     const requestSort = (key: SortKey) => {
        let direction: SortDirection = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Siren className="h-6 w-6 text-destructive" />
                        Advanced Alert Center
                    </CardTitle>
                    <CardDescription>A centralized dashboard for prioritizing and managing operational alerts.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-2 mb-4">
                        <Filter className="h-5 w-5 text-muted-foreground" />
                         <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">Priority <ChevronDown className="ml-2 h-4 w-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                {priorities.map(p => (
                                    <DropdownMenuCheckboxItem key={p} checked={priorityFilter.has(p)} onCheckedChange={() => handlePriorityFilterChange(p)}>{p}</DropdownMenuCheckboxItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline">Status <ChevronDown className="ml-2 h-4 w-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent>
                                {statuses.map(s => (
                                    <DropdownMenuCheckboxItem key={s} checked={statusFilter.has(s)} onCheckedChange={() => handleStatusFilterChange(s)}>{s}</DropdownMenuCheckboxItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Alert</TableHead>
                                <TableHead className="cursor-pointer" onClick={() => requestSort('priority')}>
                                    <div className="flex items-center gap-1">Priority <ArrowUpDown className="h-4 w-4" /></div>
                                </TableHead>
                                <TableHead className="cursor-pointer" onClick={() => requestSort('status')}>
                                    <div className="flex items-center gap-1">Status <ArrowUpDown className="h-4 w-4" /></div>
                                </TableHead>
                                <TableHead className="cursor-pointer hidden md:table-cell" onClick={() => requestSort('timestamp')}>
                                    <div className="flex items-center gap-1">Timestamp <ArrowUpDown className="h-4 w-4" /></div>
                                </TableHead>
                                <TableHead>Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {sortedAlerts.map((alert) => {
                                const Icon = alertIcons[alert.type];
                                return (
                                    <TableRow key={alert.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-3">
                                                <Icon className="h-5 w-5 text-muted-foreground hidden sm:block" />
                                                <div className="font-medium">{alert.title}</div>
                                            </div>
                                             <div className="text-xs text-muted-foreground md:hidden mt-1">
                                                {formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}
                                            </div>
                                        </TableCell>
                                        <TableCell><Badge variant={priorityVariant[alert.priority]}>{alert.priority}</Badge></TableCell>
                                        <TableCell><Badge variant={statusVariant[alert.status] || 'secondary'}>{alert.status}</Badge></TableCell>
                                        <TableCell className="hidden md:table-cell">{formatDistanceToNow(new Date(alert.timestamp), { addSuffix: true })}</TableCell>
                                        <TableCell>
                                            <div className="flex gap-2">
                                                <Button variant="outline" size="sm">Assign</Button>
                                                <Button variant="secondary" size="sm">Resolve</Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )
                            })}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    );
}
