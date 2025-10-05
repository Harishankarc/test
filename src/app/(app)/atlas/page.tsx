
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, ServerCrash } from "lucide-react";
import React from "react";

export default function AtlasPage() {
    return (
        <Card className="h-full w-full flex flex-col">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-6 w-6 text-primary" />
                    GIS Asset Dashboard
                </CardTitle>
                <CardDescription>
                    An interactive map showing the real-time status of all water supply assets.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex-1 flex items-center justify-center">
                <div className="text-center text-muted-foreground">
                    <ServerCrash className="h-16 w-16 mx-auto mb-4 text-destructive" />
                    <h2 className="text-xl font-semibold">Map Feature Unavailable</h2>
                    <p>This feature has been temporarily disabled due to a critical error.</p>
                </div>
            </CardContent>
        </Card>
    );
}
