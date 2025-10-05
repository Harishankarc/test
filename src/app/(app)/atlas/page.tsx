
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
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
            <CardContent className="flex-1 p-0 flex items-center justify-center bg-muted">
                <div className="text-center text-muted-foreground">
                    <p className="font-semibold">Map is temporarily unavailable.</p>
                    <p className="text-sm">The mapping feature has been disabled due to a persistent error.</p>
                </div>
            </CardContent>
        </Card>
    );
}
