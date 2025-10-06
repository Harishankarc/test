'use client';

import React, { useEffect, useMemo } from 'react';
import { GoogleMap, useJsApiLoader, Polyline, InfoWindow } from '@react-google-maps/api';
import type { Pipeline } from '@/hooks/use-location-data';
import { Loader2 } from 'lucide-react';

const containerStyle = {
  width: '100%',
  height: '100%'
};

type PipelineMapProps = {
  pipelines: Pipeline[];
  panchayatName: string;
};

export function PipelineMap({ pipelines, panchayatName }: PipelineMapProps) {
    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    });

    const [map, setMap] = React.useState<google.maps.Map | null>(null)
    const [selectedPipeline, setSelectedPipeline] = React.useState<Pipeline | null>(null);

    const bounds = useMemo(() => {
        if (typeof window === 'undefined' || !window.google) return null;
        const newBounds = new window.google.maps.LatLngBounds();
        pipelines.forEach(pipeline => {
            if(pipeline.nodes) {
                pipeline.nodes.forEach(node => {
                    newBounds.extend(new window.google.maps.LatLng(node.latitude, node.longitude));
                });
            }
        });
        return newBounds;
    }, [pipelines]);


    useEffect(() => {
        if (map && bounds) {
            map.fitBounds(bounds);
        }
    }, [map, bounds]);

    if (loadError) {
        return <div className="h-full w-full flex items-center justify-center text-destructive">Error loading maps.</div>;
    }

    if (!isLoaded) {
        return (
            <div className="h-full w-full bg-muted flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="ml-4">Initializing Map...</p>
            </div>
        );
    }
    
    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            zoom={14}
            center={bounds ? bounds.getCenter().toJSON() : { lat: 20.5937, lng: 78.9629 }}
            onLoad={setMap}
            onUnmount={() => setMap(null)}
            options={{
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false,
            }}
        >
            {pipelines.map(pipeline => (
                <Polyline
                    key={pipeline.id}
                    path={pipeline.nodes.map(node => ({ lat: node.latitude, lng: node.longitude }))}
                    options={{ strokeColor: '#2962FF', strokeWeight: 4 }}
                    onClick={() => setSelectedPipeline(pipeline)}
                />
            ))}

            {selectedPipeline && selectedPipeline.nodes[0] && (
                <InfoWindow
                    position={{ lat: selectedPipeline.nodes[0].latitude, lng: selectedPipeline.nodes[0].longitude }}
                    onCloseClick={() => setSelectedPipeline(null)}
                >
                    <div className="p-1 space-y-1">
                        <h3 className="font-bold">{selectedPipeline.name}</h3>
                        <p className="text-sm">Status: <span className="font-medium">{selectedPipeline.status}</span></p>
                        <p className="text-sm">Length: {selectedPipeline.details.lengthKm} km</p>
                    </div>
                </InfoWindow>
            )}
        </GoogleMap>
    );
}