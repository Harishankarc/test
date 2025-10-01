import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { alertData } from "@/lib/placeholder-data";
import type { Alert } from "@/lib/placeholder-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Siren, Droplets, Power, Waves } from 'lucide-react';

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

export default function AlertsPage() {
    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Siren className="h-6 w-6 text-destructive" />
                        Active Alerts
                    </CardTitle>
                    <CardDescription>A list of all current system alerts, sorted by priority.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {alertData.sort((a, b) => {
                            const priorities = { 'High': 1, 'Medium': 2, 'Low': 3 };
                            return priorities[a.priority] - priorities[b.priority];
                        }).map((alert) => {
                            const Icon = alertIcons[alert.type];
                            return (
                                <Card key={alert.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 p-4">
                                    <div className="rounded-full bg-secondary p-3">
                                      <Icon className="h-6 w-6 text-muted-foreground" />
                                    </div>
                                    <div className="space-y-1">
                                        <div className="font-medium flex items-center gap-2">
                                            {alert.title}
                                            <Badge variant={priorityVariant[alert.priority]}>{alert.priority}</Badge>
                                        </div>
                                        <p className="text-sm text-muted-foreground">{alert.description}</p>
                                        <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                                    </div>
                                    <div>
                                        <Button size="sm" variant="outline">View Details</Button>
                                    </div>
                                </Card>
                            )
                        })}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
