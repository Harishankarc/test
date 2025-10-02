
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Bot, MessageSquare, Siren } from "lucide-react";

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
                        <Button asChild variant="outline" className="h-20 flex-col gap-1">
                            <Link href="/public/complaints">
                                <MessageSquare className="h-6 w-6" />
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
        </div>
    );
}
