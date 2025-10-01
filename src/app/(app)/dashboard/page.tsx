import { Droplets, Power, ShieldAlert, Waves, Siren, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { StatsCard } from '@/components/dashboard/stats-card';
import { WeeklySupplyChart } from '@/components/dashboard/weekly-supply-chart';
import { waterLevelData, alertData } from '@/lib/placeholder-data';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Alert } from '@/lib/placeholder-data';

const alertIcons = {
    'Leakage': Waves,
    'Water Quality': Droplets,
    'Pump Fault': Power,
}

const priorityVariant = {
    'High': 'destructive',
    'Medium': 'default',
    'Low': 'secondary',
} as const;

export default function DashboardPage() {
    const topAlerts = alertData.sort((a, b) => {
        const priorities = { 'High': 1, 'Medium': 2, 'Low': 3 };
        return priorities[a.priority] - priorities[b.priority];
    }).slice(0, 3);

  return (
    <div className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Water Supplied Today"
          value="45,000 L"
          icon={Waves}
          description="Target: 50,000 L"
          className="bg-card text-card-foreground"
        />
        <StatsCard
          title="Active Pumps"
          value="2 / 4"
          icon={Power}
          description="1 pump has a fault"
          className="bg-card text-card-foreground"
        />
        <StatsCard
          title="Water Quality"
          value="Safe"
          icon={Droplets}
          description="Last test: 2 hours ago"
          className="bg-card text-card-foreground [&_.font-bold]:text-green-300"
        />
        <StatsCard
          title="Active Alerts"
          value={alertData.length.toString()}
          icon={ShieldAlert}
          description={`${alertData.filter(a => a.priority === 'High').length} high priority`}
          className="bg-card text-card-foreground [&_.font-bold]:text-red-400"
        />
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-6">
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
                <CardHeader className="flex flex-row items-center justify-between">
                    <div>
                        <CardTitle className="flex items-center gap-2">
                            <Siren className="h-5 w-5 text-destructive" />
                            Recent Alerts
                        </CardTitle>
                        <CardDescription>Top priority active alerts in the system.</CardDescription>
                    </div>
                    <Button asChild variant="outline" size="sm">
                        <Link href="/alerts">
                            View All <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                    {topAlerts.map((alert) => {
                        const Icon = alertIcons[alert.type];
                        return (
                             <Card key={alert.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 p-3">
                                <div className="rounded-full bg-secondary p-2.5">
                                  <Icon className="h-5 w-5 text-muted-foreground" />
                                </div>
                                <div className="space-y-0.5">
                                    <div className="font-medium text-sm flex items-center gap-2">
                                        {alert.title}
                                        <Badge variant={priorityVariant[alert.priority]}>{alert.priority}</Badge>
                                    </div>
                                    <p className="text-xs text-muted-foreground">{alert.description}</p>
                                </div>
                                <p className="text-xs text-muted-foreground justify-self-end">{alert.timestamp}</p>
                            </Card>
                        )
                    })}
                </CardContent>
            </Card>
        </div>
        <Card>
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
