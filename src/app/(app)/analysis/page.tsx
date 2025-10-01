import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { WeeklySupplyChart } from "@/components/dashboard/weekly-supply-chart";
import { PumpPerformanceChart } from "@/components/dashboard/pump-performance-chart";

export default function AnalysisPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Weekly Supply Hours</CardTitle>
                    <CardDescription>Total water supply duration for the past 7 days.</CardDescription>
                </CardHeader>
                <CardContent>
                    <WeeklySupplyChart />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Pump Performance Trends</CardTitle>
                    <CardDescription>Total running hours for each pump in the last week.</CardDescription>
                </CardHeader>
                <CardContent>
                    <PumpPerformanceChart />
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Water Quality Trends</CardTitle>
                    <CardDescription>Coming soon: Track pH, turbidity and other parameters over time.</CardDescription>
                </CardHeader>
                <CardContent className="h-48 flex items-center justify-center text-muted-foreground">
                    Chart will be available here.
                </CardContent>
            </Card>
        </div>
    );
}
