'use client';

import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { RefreshCw, TrendingUp } from "lucide-react"
import { WaterLevelTrendChart } from "@/components/dashboard/water-level-trend-chart"
import { useWaterLevel } from "@/hooks/use-water-level";

export default function WaterLevelPage() {
    const { level: mainOHTLevel, lastUpdated } = useWaterLevel('TNK-01', 75);
    const { level: hamlet1Level } = useWaterLevel('TNK-02', 90);
    const { level: schoolLevel } = useWaterLevel('TNK-03', 40);

    const waterLevelData = [
        { id: 'TNK-01', location: 'Main OHT', level: mainOHTLevel, capacity: 50000, lastUpdated: lastUpdated },
        { id: 'TNK-02', location: 'Hamlet 1 OHT', level: hamlet1Level, capacity: 20000, lastUpdated: '5 mins ago' },
        { id: 'TNK-03', location: 'School Reservoir', level: schoolLevel, capacity: 10000, lastUpdated: '1 hour ago' },
    ];
    
    // In a real app, this would trigger a re-fetch or recalculation.
    // For now, it doesn't need to do anything as the hook updates automatically from storage.
    const handleRefresh = () => {
        window.location.reload();
    };

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader className="flex-row items-center justify-between">
                    <div>
                        <CardTitle>Tank Water Levels</CardTitle>
                        <CardDescription>Live status of all water tanks and reservoirs.</CardDescription>
                    </div>
                    <Button onClick={handleRefresh} variant="outline">
                        <RefreshCw className="mr-2 h-4 w-4" /> Refresh
                    </Button>
                </CardHeader>
                <CardContent className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
                    {waterLevelData.map((tank) => (
                        <Card key={tank.id}>
                            <CardHeader>
                                <CardTitle className="text-lg">{tank.location}</CardTitle>
                                <CardDescription>{(tank.capacity / 1000)}k Liters Capacity</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-2">
                                <div className="flex justify-between items-baseline">
                                    <span className="text-3xl font-bold">{tank.level.toFixed(0)}%</span>
                                    <span className="text-xs text-muted-foreground">
                                        {tank.id === 'TNK-01' ? tank.lastUpdated : `Updated ${tank.lastUpdated}`}
                                    </span>
                                </div>
                                <Progress value={tank.level} className="h-3" />
                            </CardContent>
                        </Card>
                    ))}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <TrendingUp className="h-5 w-5" />
                        Main OHT Level Trend (Last 24h)
                    </CardTitle>
                    <CardDescription>Hourly water level fluctuations in the main overhead tank.</CardDescription>
                </CardHeader>
                <CardContent>
                    <WaterLevelTrendChart />
                </CardContent>
            </Card>
        </div>
    )
}
