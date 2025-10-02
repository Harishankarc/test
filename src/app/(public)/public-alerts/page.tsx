

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { alertData } from "@/lib/placeholder-data";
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

export default function PublicAlertsPage() {
    const publicAlerts = alertData.filter(alert => alert.priority === 'High');

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Siren className="h-6 w-6 text-destructive" />
                        Public Alerts
                    </CardTitle>
                    <CardDescription>A list of high-priority system alerts affecting the community.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        {publicAlerts.length > 0 ? publicAlerts.map((alert) => {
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
                                </Card>
                            )
                        }) : (
                            <div className="text-center text-muted-foreground py-12">
                                <p>There are no high-priority public alerts at this time.</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
