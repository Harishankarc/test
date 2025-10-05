
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, ServerCrash } from "lucide-react";
import React, { Suspense } from "react";
import { Map } from "@/components/atlas/map";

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
            <CardContent className="flex-1">
                 <Suspense fallback={<div className="h-full w-full bg-muted animate-pulse flex items-center justify-center">Loading Map...</div>}>
                    <Map />
                </Suspense>
            </CardContent>
        </Card>
    );
}
