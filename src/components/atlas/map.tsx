
'use client';

import React, { useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker, InfoWindow, Polyline, Polygon } from '@react-google-maps/api';
import { useAssets } from '@/hooks/use-atlas-data';
import type { Asset } from '@/hooks/use-atlas-data';
import { useUser } from '@/firebase';

const containerStyle = {
  width: '100%',
  height: '100%'
};

const center = {
  lat: 26.8467,
  lng: 80.9462
};

// --- SVG Icon Data URIs ---
const iconSvgs = {
    pump: `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#4f46e5" stroke="white" stroke-width="1.5"><path d="M14 14h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M14 4h3v16h-3zM8 4H5v16h3z"/><path d="M12 4v16"/></svg>`)}`,
    tank: `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#3b82f6" stroke="white" stroke-width="1.5"><path d="M20.54 5.54a1 1 0 0 0-1.42 0L12 12.59 4.88 5.46a1 1 0 0 0-1.42 1.42L12 15.41l8.54-8.47a1 1 0 0 0 0-1.42Z"/><path d="M3.5 22h17"/><path d="m5 22 1-10c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2l1 10"/></svg>`)}`,
    'test-point': `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#ef4444" stroke="white" stroke-width="1.5"><path d="M14 4v2.45c0 1.69-.64 3.2-1.76 4.31L9 14.36c-1.11 1.1-1.76 2.62-1.76 4.3V20h4v-1.35c0-1.69.64-3.2 1.76-4.31L16 10.72c1.11-1.1 1.76-2.62 1.76-4.3V4"/><path d="M15.5 4h-7"/><path d="M9 20h4"/><path d="M12 2v2"/></svg>`)}`,
    household: `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#6b7280" stroke="white" stroke-width="1.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`)}`,
    valve: `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#f59e0b" stroke="white" stroke-width="1.5"><path d="M12 12a5 5 0 0 0 5-5V3H7v4a5 5 0 0 0 5 5z"/><path d="M12 12a5 5 0 0 0-5 5v4h10v-4a5 5 0 0 0-5-5z"/><path d="M12 12a5 5 0 0 1 5 5v4H7v-4a5 5 0 0 1 5-5z"/><path d="M12 12a5 5 0 0 1-5-5V3h10v4a5 5 0 0 1-5 5z"/><path d="m19 12-2-2M5 12l2-2M19 12l2 2M5 12l-2 2"/></svg>`)}`,
};

const createIcon = (type: keyof typeof iconSvgs) => {
    if (typeof window === 'undefined' || !iconSvgs[type]) return undefined;
    return {
      url: iconSvgs[type],
      scaledSize: new window.google.maps.Size(32, 32),
      anchor: new window.google.maps.Point(16, 32),
    };
};

function renderAssetPopupContent(asset: Asset) {
    const details = asset.details || {};
    // This is a simple version. In a real app, you might use a portal or a more complex InfoWindow component.
    // For now, we'll create a string of HTML.
    const contentString = `
        <div class="space-y-1 text-sm p-1">
            <h3 class="font-bold text-base">${asset.name}</h3>
            <p><strong>ID:</strong> ${asset.assetId}</p>
            <p><strong>Type:</strong> ${asset.type}</p>
            <p><strong>Status:</strong> <span class="font-semibold">${asset.status}</span></p>
            ${details.pumpingCapacityMLD ? `<p><strong>Capacity:</strong> ${details.pumpingCapacityMLD} MLD</p>` : ''}
            ${details.powerConsumptionKW ? `<p><strong>Power:</strong> ${details.powerConsumptionKW} KW</p>` : ''}
            ${details.capacityLiters ? `<p><strong>Capacity:</strong> ${details.capacityLiters / 1000}k L</p>` : ''}
            ${details.currentWaterLevelPercent !== undefined ? `<p><strong>Level:</strong> ${details.currentWaterLevelPercent}%</p>` : ''}
            ${details.lengthKm ? `<p><strong>Length:</strong> ${details.lengthKm} km</p>` : ''}
            ${details.flowCapacityMLD ? `<p><strong>Flow Capacity:</strong> ${details.flowCapacityMLD} MLD</p>` : ''}
            ${details.pressure ? `<p><strong>Pressure:</strong> ${details.pressure} bar</p>` : ''}
            ${details.tds ? `<p><strong>TDS:</strong> ${details.tds}</p>` : ''}
            ${details.ph ? `<p><strong>pH:</strong> ${details.ph}</p>` : ''}
            ${details.turbidity ? `<p><strong>Turbidity:</strong> ${details.turbidity}</p>` : ''}
            ${details.householdCount ? `<p><strong>Households:</strong> ${details.householdCount}</p>` : ''}
            ${details.areaSqKm ? `<p><strong>Area:</strong> ${details.areaSqKm} km²</p>` : ''}
            <p class="text-xs text-slate-500 pt-1">Last Updated: ${new Date(asset.lastUpdated).toLocaleString()}</p>
        </div>
    `;
    return contentString;
}


export function Map() {
    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    });

    const { user, isUserLoading } = useUser();
    const { assets, isLoading: assetsLoading, error: assetsError } = useAssets();
    const [selectedAsset, setSelectedAsset] = useState<Asset | null>(null);
    
    const isLoading = assetsLoading || isUserLoading || !isLoaded;
    const error = assetsError || loadError;
    
    if (isLoading) {
        return <div className="h-full w-full bg-muted animate-pulse flex items-center justify-center">Loading Map Data...</div>;
    }

    if (error) {
        return <div className="h-full w-full flex items-center justify-center text-destructive">Error: {error.message}</div>;
    }

    if (!user) {
        return <div className="h-full w-full flex items-center justify-center text-muted-foreground">Please log in to view the map.</div>;
    }
    
    if (!assets) {
        return <div className="h-full w-full flex items-center justify-center text-muted-foreground">No asset data available.</div>;
    }

    return (
        <GoogleMap
            mapContainerStyle={containerStyle}
            center={center}
            zoom={14}
            options={{
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false,
                styles: [
                  {
                    "featureType": "poi",
                    "stylers": [{ "visibility": "off" }]
                  },
                  {
                    "featureType": "transit",
                    "stylers": [{ "visibility": "off" }]
                  }
                ]
            }}
        >
            {(assets || []).map(asset => {
                if (asset.type === 'pipeline' && asset.nodes && asset.nodes.length > 0) {
                    const path = asset.nodes.map(node => ({ lat: node.latitude, lng: node.longitude }));
                    return (
                        <Polyline
                            key={asset.assetId}
                            path={path}
                            options={{ strokeColor: '#3b82f6', strokeWeight: 3 }}
                            onClick={() => setSelectedAsset(asset)}
                        />
                    );
                }
                
                if (asset.type === 'reservoir' && asset.nodes && asset.nodes.length > 0) {
                    const path = asset.nodes.map(node => ({ lat: node.latitude, lng: node.longitude }));
                    return (
                        <Polygon
                            key={asset.assetId}
                            paths={path}
                            options={{ fillColor: '#bfdbfe', strokeColor: '#60a5fa', strokeWeight: 2 }}
                            onClick={() => setSelectedAsset(asset)}
                        />
                    );
                }

                const iconKey = asset.type as keyof typeof iconSvgs;
                const position = { lat: asset.location.latitude, lng: asset.location.longitude };
                if (asset.location && iconSvgs[iconKey]) {
                    return (
                        <Marker 
                            key={asset.assetId} 
                            position={position}
                            icon={createIcon(iconKey)}
                            onClick={() => setSelectedAsset(asset)}
                        />
                    );
                }
                
                return null;
            })}

            {selectedAsset && (
                <InfoWindow
                    position={{ lat: selectedAsset.location.latitude, lng: selectedAsset.location.longitude }}
                    onCloseClick={() => setSelectedAsset(null)}
                >
                    <div dangerouslySetInnerHTML={{ __html: renderAssetPopupContent(selectedAsset) }}></div>
                </InfoWindow>
            )}
        </GoogleMap>
    );
}
