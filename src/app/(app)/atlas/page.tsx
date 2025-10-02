
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin } from "lucide-react";
import dynamic from 'next/dynamic';
import React from "react";

const Map = dynamic(() => import('@/components/atlas/map').then(m => m.Map), {
    ssr: false,
    loading: () => <div className="h-full w-full bg-muted animate-pulse flex items-center justify-center">Loading Map...</div>,
});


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
