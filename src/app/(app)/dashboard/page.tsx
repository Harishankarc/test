import { Droplets, Power, ShieldAlert, Waves } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { StatsCard } from '@/components/dashboard/stats-card';
import { WeeklySupplyChart } from '@/components/dashboard/weekly-supply-chart';
import { waterLevelData } from '@/lib/placeholder-data';
import { Progress } from '@/components/ui/progress';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Water Supplied Today"
          value="45,000 L"
          icon={Waves}
          description="Target: 50,000 L"
        />
        <StatsCard
          title="Active Pumps"
          value="2 / 4"
          icon={Power}
          description="1 pump has a fault"
        />
        <StatsCard
          title="Water Quality"
          value="Safe"
          icon={Droplets}
          description="Last test: 2 hours ago"
          className="[&_.font-bold]:text-accent"
        />
        <StatsCard
          title="Active Alerts"
          value="3"
          icon={ShieldAlert}
          description="1 high priority leakage"
          className="[&_.font-bold]:text-destructive"
        />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Weekly Supply Hours</CardTitle>
            <CardDescription>Total water supply duration for the past 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <WeeklySupplyChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Tank Water Levels</CardTitle>
            <CardDescription>Live status of main water tanks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {waterLevelData.map((tank) => (
                <div key={tank.id}>
                    <div className="flex justify-between mb-1">
                        <span className="text-sm font-medium">{tank.location}</span>
                        <span className="text-sm text-muted-foreground">{tank.level}%</span>
                    </div>
                    <Progress value={tank.level} aria-label={`${tank.location} water level at ${tank.level}%`}/>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
