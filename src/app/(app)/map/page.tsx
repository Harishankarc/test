'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { PipelineMap } from "@/components/atlas/pipeline-map";
import { usePipelines, useMarkers } from "@/hooks/use-location-data";
import { Loader2, MapPin } from "lucide-react";
import { useSearchParams } from 'next/navigation'
import React from "react";

export default function MapPage() {
    const searchParams = useSearchParams();
    const state = searchParams.get('state');
    const district = searchParams.get('district');
    const mandal = searchParams.get('mandal');
    const panchayatId = searchParams.get('panchayatId');
    const panchayatName = searchParams.get('panchayatName');

    const { data: pipelines, isLoading: isLoadingPipelines } = usePipelines(state, district, mandal, panchayatId);
    const { data: markers, isLoading: isLoadingMarkers } = useMarkers(state, district, mandal, panchayatId);

    const isLoading = isLoadingPipelines || isLoadingMarkers;

    if (!panchayatId || !panchayatName) {
        return (
            <div className="h-full w-full bg-muted flex flex-col items-center justify-center text-center">
                <MapPin className="h-12 w-12 text-muted-foreground mb-4" />
                <h2 className="text-xl font-semibold">No Location Selected</h2>
                <p className="text-muted-foreground">Please go to the Atlas page and select a location to view its map.</p>
            </div>
        )
    }
    
    return (
        <div className="h-full w-full">
             {isLoading ? (
                 <div className="h-full w-full bg-muted flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    <p className="ml-4">Loading map for {panchayatName}...</p>
                </div>
             ) : (
                pipelines && pipelines.length > 0 && markers ? (
                    <PipelineMap pipelines={pipelines} markers={markers} panchayatName={panchayatName} />
                ) : (
                    <div className="h-full w-full bg-muted flex items-center justify-center">
                        <p className="text-muted-foreground">No simulation data available for {panchayatName}.</p>
                    </div>
                )
             )}
        </div>
    );
}
