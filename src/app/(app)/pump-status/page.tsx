
'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Square, List, LineChart, Loader2, AlertTriangle, Settings } from 'lucide-react';
import { usePumpSession } from '@/hooks/use-pump-session';
import { useFirebase } from '@/firebase';
import { useOperatorProfile, usePumpLogs } from '@/hooks/use-pump-data';
import { PumpPerformanceChart } from '@/components/dashboard/pump-performance-chart';
import { PumpLogTable } from '@/components/pump-status/pump-log-table';
import { format, formatDistanceToNow, differenceInMinutes, differenceInHours } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';
import { ManualLevelUpdate } from '@/components/pump-status/manual-level-update';

function formatDuration(seconds: number) {
    const h = Math.floor(seconds / 3600).toString().padStart(2, '0');
    const m = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
    const s = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${h}:${m}:${s}`;
}

export default function PumpStatusPage() {
    const { user } = useFirebase();
    const { data: operatorProfile, isLoading: isLoadingProfile } = useOperatorProfile(user?.uid);
    const { activeSession, startPump, stopPump, elapsedSeconds, isReady, isLoading: isSessionLoading, isManualUpdateEnabled, setManualUpdateEnabled } = usePumpSession(user?.uid, operatorProfile);
    const { data: logs, isLoading: isLoadingLogs } = usePumpLogs(user?.uid);

    const today = new Date();
    const todayLogs = logs?.filter(log => log.offTime && new Date(log.offTime).toDateString() === today.toDateString()) || [];
    
    const totalRunningHoursToday = todayLogs.reduce((acc, log) => acc + (log.durationHours || 0), 0);
    const totalWaterProducedToday = todayLogs.reduce((acc, log) => acc + (log.waterProducedLiters || 0), 0);
    const totalEnergyUsedToday = todayLogs.reduce((acc, log) => acc + (log.energyUsedKWh || 0), 0);

    const isLoading = isSessionLoading || isLoadingProfile || isLoadingLogs;

    if (isLoading) {
        return <div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin" /></div>;
    }

    if (!operatorProfile) {
        return (
             <Alert variant="destructive" className="max-w-lg mx-auto">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Operator Profile Not Configured</AlertTitle>
                <AlertDescription>
                    Your pump parameters are not set. Please configure your profile to start logging pump activity.
                    <Button asChild variant="secondary" className="mt-4 w-full">
                        <Link href="/operator-profile">Go to Operator Profile</Link>
                    </Button>
                </AlertDescription>
            </Alert>
        )
    }

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Pump Control</CardTitle>
                        <CardDescription>Start or stop the pump to log a new session.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <Button
                                size="lg"
                                className="h-20 w-40 text-lg bg-green-600 hover:bg-green-700"
                                onClick={startPump}
                                disabled={!isReady || activeSession.status === 'ON'}
                            >
                                <Play className="mr-2" /> PUMP ON
                            </Button>
                            <Button
                                size="lg"
                                className="h-20 w-40 text-lg bg-red-600 hover:bg-red-700"
                                onClick={stopPump}
                                disabled={!isReady || activeSession.status === 'OFF'}
                            >
                                <Square className="mr-2" /> PUMP OFF
                            </Button>
                        </div>
                         <Card className="p-4 bg-muted/50 w-full sm:w-auto text-center sm:text-left">
                            <p className="text-sm text-muted-foreground">Current Status</p>
                            {activeSession.status === 'ON' ? (
                                 <div className="flex items-baseline justify-center sm:justify-start gap-2">
                                    <p className="text-2xl font-bold text-green-600">ON</p>
                                    <p className="text-muted-foreground">for {formatDuration(elapsedSeconds)}</p>
                                </div>
                            ) : (
                                <p className="text-2xl font-bold text-red-600">OFF</p>
                            )}
                            {activeSession.lastOnTime && <p className="text-xs text-muted-foreground">Last ON: {formatDistanceToNow(new Date(activeSession.lastOnTime), { addSuffix: true })}</p>}
                        </Card>
                    </CardContent>
                </Card>
                <ManualLevelUpdate isEnabled={isManualUpdateEnabled} onUpdate={() => setManualUpdateEnabled(false)} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                    <CardHeader><CardTitle>Total Running Hours (Today)</CardTitle></CardHeader>
                    <CardContent><p className="text-3xl font-bold">{totalRunningHoursToday.toFixed(2)} hrs</p></CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Total Water Produced (Today)</CardTitle></CardHeader>
                    <CardContent><p className="text-3xl font-bold">{(totalWaterProducedToday / 1000).toFixed(2)} kL</p></CardContent>
                </Card>
                <Card>
                    <CardHeader><CardTitle>Total Energy Used (Today)</CardTitle></CardHeader>
                    <CardContent><p className="text-3xl font-bold">{totalEnergyUsedToday.toFixed(2)} kWh</p></CardContent>
                </Card>
            </div>
            
             <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <List /> Recent Pump Logs
                    </CardTitle>
                    <CardDescription>Showing the last 10 completed pump sessions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <PumpLogTable logs={logs?.slice(0, 10) || []} />
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <LineChart /> Analytics
                    </CardTitle>
                    <CardDescription>Performance trends over the last 24 hours.</CardDescription>
                </CardHeader>
                <CardContent>
                    <PumpPerformanceChart />
                </CardContent>
            </Card>
        </div>
    );
}
