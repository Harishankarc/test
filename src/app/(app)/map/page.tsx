
'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { usePipelines, useMarkers } from '@/hooks/use-location-data';
import { PipelineMap } from '@/components/atlas/pipeline-map';
import { Loader2, MapPinOff } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

function FullscreenMap() {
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
            <Card className="h-full w-full">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><MapPinOff className="h-6 w-6 text-destructive"/> No Location Selected</CardTitle>
                    <CardDescription>To view a map, please first select a location from the Atlas page.</CardDescription>
                </CardHeader>
                <CardContent className="h-full w-full flex items-center justify-center bg-muted rounded-b-lg">
                    <div className="text-center">
                        <p className="text-muted-foreground">Please navigate to the Atlas page to select a panchayat.</p>
                    </div>
                </CardContent>
            </Card>
        );
    }
    
    return (
        <Card className="h-full w-full flex flex-col">
            <CardHeader>
                <CardTitle>Pipeline Map: {panchayatName}</CardTitle>
                <CardDescription>Fullscreen view of the water supply network simulation.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1">
                 {isLoading ? (
                    <div className="h-full w-full bg-muted flex items-center justify-center rounded-lg">
                        <Loader2 className="h-8 w-8 animate-spin text-primary" />
                        <p className="ml-4">Loading map for {panchayatName}...</p>
                    </div>
                ) : pipelines && pipelines.length > 0 && markers ? (
                    <div className="h-full w-full rounded-lg overflow-hidden border">
                        <PipelineMap pipelines={pipelines} markers={markers} panchayatName={panchayatName} />
                    </div>
                ) : (
                    <div className="h-full w-full bg-muted flex items-center justify-center rounded-lg">
                        <p className="text-muted-foreground">No simulation data available for {panchayatName}.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}

export default function FullscreenMapPage() {
    return (
        <Suspense fallback={
            <div className="h-full w-full flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        }>
            <FullscreenMap />
        </Suspense>
    );
}
