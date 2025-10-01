
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Siren, Clock, ShieldX } from "lucide-react";

export default function PublicDashboardPage() {
    const isWaterAvailable = true;
    const supplyTimings = "6:00 AM - 9:00 AM & 5:00 PM - 8:00 PM";
    const alerts = [
        { id: 1, title: "Pipeline Repair", message: "Repair work on the main line near the school is ongoing. Supply might be at low pressure.", priority: "medium" },
    ];

    return (
        <div className="space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Clock className="h-6 w-6 text-primary" />
                        Today's Water Supply
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    {isWaterAvailable ? (
                        <div>
                            <p className="text-2xl font-bold text-accent">{supplyTimings}</p>
                            <p className="text-muted-foreground">Timings are approximate. Please store sufficient water.</p>
                        </div>
                    ) : (
                        <div className="text-center">
                            <ShieldX className="h-12 w-12 text-destructive mx-auto mb-2" />
                            <p className="text-xl font-bold text-destructive">No Water Supply Today</p>
                            <p className="text-muted-foreground">Supply is suspended due to scheduled maintenance work.</p>
                        </div>
                    )}
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Siren className="h-6 w-6 text-destructive" />
                        Emergency Alerts
                    </CardTitle>
                    <CardDescription>Important notices regarding your water supply.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {alerts.length > 0 ? alerts.map(alert => (
                         <div key={alert.id} className="border-l-4 border-yellow-500 p-4 bg-secondary/50 rounded-r-lg">
                            <h4 className="font-bold">{alert.title}</h4>
                            <p className="text-sm text-muted-foreground">{alert.message}</p>
                        </div>
                    )) : (
                        <p className="text-sm text-muted-foreground text-center py-4">No active alerts right now.</p>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
