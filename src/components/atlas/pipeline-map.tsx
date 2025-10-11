
'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { GoogleMap, useJsApiLoader, Polyline, InfoWindow, MarkerF } from '@react-google-maps/api';
import type { Pipeline, Marker } from '@/hooks/use-location-data';
import { Loader2 } from 'lucide-react';
import { Card } from '../ui/card';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const pipelineColors = {
  main: '#2962FF',      // Blue
  distribution: '#2E7D32', // Green
  lateral: '#EF6C00'     // Orange
};

type PipelineMapProps = {
  pipelines: Pipeline[];
  markers: Marker[];
  panchayatName: string;
};

// Custom SVG icons for markers
const markerIcons = {
  'Overhead Tank': 'data:image/svg+xml;utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="%231E88E5" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-cylinder"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/></svg>',
  'Pump House': 'data:image/svg+xml;utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="%23D84315" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-zap"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  'Valve': 'data:image/svg+xml;utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="%23388E3C" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-dot"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="1"/></svg>',
  'Public Tap': 'data:image/svg+xml;utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="%230288D1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-pipette"><path d="m2 22 1-1h3l9-9"/><path d="M3 21v-3l9-9"/><path d="m15 6 3.4-3.4a2.1 2.1 0 1 1 3 3L18 9l.4.4.4.4"/><path d="m21 3-3 3"/><path d="M12 15h3"/></svg>',
  'Leakage': 'data:image/svg+xml;utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="%23D32F2F" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-alert"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>',
  'Alert': 'data:image/svg+xml;utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="%23FBC02D" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-siren"><path d="M7 18v-6a5 5 0 0 1 10 0v6"/><path d="M5 18h14"/><path d="M12 22v-4"/><path d="M4.2 4.2l.8.8"/><path d="M19 4.2l-.8.8"/><path d="M12 2a1 1 0 0 0-1 1v1a1 1 0 0 0 2 0V3a1 1 0 0 0-1-1z"/></svg>',
};

function MapLegend() {
    return (
        <Card className="absolute bottom-2 left-2 p-2 bg-background/80 shadow-md">
            <h4 className="text-xs font-bold mb-2">Legend</h4>
            <div className="space-y-1">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-1 bg-[#2962FF]"></div>
                    <span className="text-xs">Main Line</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-1 bg-[#2E7D32]"></div>
                    <span className="text-xs">Distribution</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-1 bg-[#EF6C00]"></div>
                    <span className="text-xs">Lateral</span>
                </div>
                <div className="flex items-center gap-2">
                    <img src={markerIcons['Alert']} alt="Alert" className="w-3 h-3" />
                    <span className="text-xs">Live Alert</span>
                </div>
                <div className="flex items-center gap-2">
                    <img src={markerIcons['Overhead Tank']} alt="Tank" className="w-3 h-3" />
                    <span className="text-xs">Overhead Tank</span>
                </div>
                <div className="flex items-center gap-2">
                    <img src={markerIcons['Pump House']} alt="Pump" className="w-3 h-3" />
                    <span className="text-xs">Pump House</span>
                </div>
                <div className="flex items-center gap-2">
                    <img src={markerIcons['Valve']} alt="Valve" className="w-3 h-3" />
                    <span className="text-xs">Valve</span>
                </div>
                 <div className="flex items-center gap-2">
                    <img src={markerIcons['Public Tap']} alt="Tap" className="w-3 h-3" />
                    <span className="text-xs">Public Tap</span>
                </div>
                 <div className="flex items-center gap-2">
                    <img src={markerIcons['Leakage']} alt="Leak" className="w-3 h-3" />
                    <span className="text-xs">Leakage</span>
                </div>
            </div>
        </Card>
    );
}

export function PipelineMap({ pipelines, markers, panchayatName }: PipelineMapProps) {
    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    });

    const [map, setMap] = useState<google.maps.Map | null>(null);
    const [selectedAsset, setSelectedAsset] = useState<Pipeline | Marker | null>(null);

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
        
        markers.forEach(marker => {
             newBounds.extend(new window.google.maps.LatLng(marker.location.latitude, marker.location.longitude));
        });

        return newBounds;
    }, [pipelines, markers]);

    useEffect(() => {
        if (map && bounds && !bounds.isEmpty()) {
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
    
    const getInfoWindowPosition = (asset: Pipeline | Marker) => {
        if ('nodes' in asset && asset.nodes) { // It's a pipeline
            return { lat: asset.nodes[0].latitude, lng: asset.nodes[0].longitude };
        }
        return { lat: asset.location.latitude, lng: asset.location.longitude }; // It's a marker
    }

    return (
        <div className="relative h-full w-full">
            <GoogleMap
                mapContainerStyle={containerStyle}
                zoom={14}
                center={bounds && !bounds.isEmpty() ? bounds.getCenter().toJSON() : { lat: 13.804, lng: 77.609 }}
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
                        options={{
                            strokeColor: pipelineColors[pipeline.type] || '#212121',
                            strokeWeight: pipeline.type === 'main' ? 5 : pipeline.type === 'distribution' ? 4 : 3,
                            zIndex: pipeline.type === 'main' ? 3 : pipeline.type === 'distribution' ? 2 : 1,
                        }}
                        onClick={() => setSelectedAsset(pipeline)}
                    />
                ))}

                {markers.map(marker => (
                     <MarkerF
                        key={marker.id}
                        position={{ lat: marker.location.latitude, lng: marker.location.longitude }}
                        title={marker.name}
                        icon={{
                            url: markerIcons[marker.type],
                            scaledSize: new google.maps.Size(marker.type === 'Leakage' || marker.type === 'Alert' ? 28 : 32, marker.type === 'Leakage' || marker.type === 'Alert' ? 28 : 32),
                            anchor: new google.maps.Point(marker.type === 'Leakage' || marker.type === 'Alert' ? 14 : 16, marker.type === 'Leakage' || marker.type === 'Alert' ? 14 : 16),
                        }}
                        onClick={() => setSelectedAsset(marker)}
                        zIndex={marker.type === 'Alert' ? 10 : 5}
                    />
                ))}

                {selectedAsset && (
                    <InfoWindow
                        position={getInfoWindowPosition(selectedAsset)}
                        onCloseClick={() => setSelectedAsset(null)}
                    >
                        <div className="p-1 space-y-1">
                            <h3 className="font-bold">{selectedAsset.name}</h3>
                             {'status' in selectedAsset && <p className="text-sm">Status: <span className="font-medium">{selectedAsset.status}</span></p>}
                             {'type' in selectedAsset && <p className="text-sm">Type: <span className="font-medium">{selectedAsset.type}</span></p>}
                        </div>
                    </InfoWindow>
                )}
            </GoogleMap>
            <MapLegend />
        </div>
    );
}
