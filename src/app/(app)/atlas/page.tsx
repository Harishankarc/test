
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import { Map } from "@/components/atlas/map";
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
            <CardContent className="flex-1 p-0">
                <Map />
            </CardContent>
        </Card>
    );
}
