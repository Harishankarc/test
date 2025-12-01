
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Bot, MessageSquare, Siren, Clock, AlertTriangle } from "lucide-react";
import { supplyTimingsData } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";

const statusVariant = {
    'Completed': 'secondary',
    'Ongoing': 'default',
    'Upcoming': 'outline',
} as const;


export default function PublicDashboardPage() {
    return (
        <div className="space-y-6">
            <Card className="text-center">
                <CardHeader>
                    <CardTitle>Welcome to Jala Suraksha</CardTitle>
                    <CardDescription>Your public portal for water supply information.</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="mb-6 text-muted-foreground">
                        Here you can find important alerts, check water quality, report issues, and talk to our AI assistant.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <Button asChild variant="outline" className="h-20 flex-col gap-1">
                            <Link href="/public-alerts">
                                <Siren className="h-6 w-6" />
                                <span>View Alerts</span>
                            </Link>
                        </Button>
                        <Button asChild variant="outline" className="h-20 flex-col gap-1 border-primary text-primary hover:bg-primary/5 hover:text-primary">
                            <Link href="/public/complaints">
                                <AlertTriangle className="h-6 w-6" />
                                <span>Report Issue</span>
                            </Link>
                        </Button>
                        <Button asChild variant="default" className="h-20 flex-col gap-1">
                            <Link href="/assistant">
                                <Bot className="h-6 w-6" />
                                <span>Talk to Assistant</span>
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Clock className="h-6 w-6 text-primary" />
                        Today's Water Supply Schedule
                    </CardTitle>
                    <CardDescription>Estimated water supply timings for different areas.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    {supplyTimingsData.map((timing, index) => (
                        <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                            <div>
                                <p className="font-semibold">{timing.area}</p>
                                <p className="text-sm text-muted-foreground">{timing.time}</p>
                            </div>
                            <Badge variant={statusVariant[timing.status]}>{timing.status}</Badge>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </div>
    );
}
