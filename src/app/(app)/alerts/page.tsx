
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { alertData } from "@/lib/placeholder-data";
import { Badge } from "@/components/ui/badge";
import { Siren, Droplets, Power, Waves } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const alertIcons: { [key: string]: React.ElementType } = {
    'Leakage': Waves,
    'Water Quality': Droplets,
    'Pump Fault': Power,
}

const priorityVariant: { [key: string]: 'destructive' | 'default' | 'secondary' } = {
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
                    <CardDescription>A list of all current system alerts, sorted by priority. Click on an alert to see more details.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible className="w-full space-y-2">
                        {alertData.sort((a, b) => {
                            const priorities = { 'High': 1, 'Medium': 2, 'Low': 3 };
                            return priorities[a.priority] - priorities[b.priority];
                        }).map((alert) => {
                            const Icon = alertIcons[alert.type];
                            return (
                                <AccordionItem key={alert.id} value={alert.id} className="border rounded-lg px-4 bg-card">
                                    <AccordionTrigger className="w-full text-left hover:no-underline">
                                        <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 w-full py-2">
                                             <div className="rounded-full bg-secondary p-3">
                                              <Icon className="h-6 w-6 text-muted-foreground" />
                                            </div>
                                            <div className="space-y-1 text-left">
                                                <div className="font-medium flex items-center gap-2">
                                                    {alert.title}
                                                </div>
                                                <p className="text-sm text-muted-foreground">{alert.description}</p>
                                                <p className="text-xs text-muted-foreground">{alert.timestamp}</p>
                                            </div>
                                            <Badge variant={priorityVariant[alert.priority]}>{alert.priority}</Badge>
                                        </div>
                                    </AccordionTrigger>
                                    <AccordionContent>
                                        <div className="border-t pt-4 mt-2">
                                            <h4 className="font-semibold mb-2">Details</h4>
                                            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
                                                {Object.entries(alert.details).map(([key, value]) => (
                                                    <React.Fragment key={key}>
                                                        <div className="text-muted-foreground">{key}</div>
                                                        <div className="font-medium text-right">{value}</div>
                                                    </React.Fragment>
                                                ))}
                                            </div>
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            )
                        })}
                    </Accordion>
                </CardContent>
            </Card>
        </div>
    );
}
