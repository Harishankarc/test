
'use client';

import React from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup, Polyline, Polygon, useMapEvents } from 'react-leaflet';
import { useAssets, useUserMarkers } from '@/hooks/use-atlas-data';
import type { Asset, UserMarker } from '@/hooks/use-atlas-data';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { useFirebase, useUser } from '@/firebase';

// --- SVG Icon Definitions ---
const iconSvgs = {
    pump: `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#4f46e5" stroke="white" stroke-width="1.5">
            <path d="M14 14h2a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/>
            <path d="M14 4h3v16h-3zM8 4H5v16h3z"/>
            <path d="M12 4v16"/>
        </svg>`,
    tank: `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#3b82f6" stroke="white" stroke-width="1.5">
            <path d="M20.54 5.54a1 1 0 0 0-1.42 0L12 12.59 4.88 5.46a1 1 0 0 0-1.42 1.42L12 15.41l8.54-8.47a1 1 0 0 0 0-1.42Z"/>
            <path d="M3.5 22h17"/>
            <path d="m5 22 1-10c0-1.1.9-2 2-2h8c1.1 0 2 .9 2 2l1 10"/>
        </svg>`,
    'test-point': `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#ef4444" stroke="white" stroke-width="1.5">
            <path d="M14 4v2.45c0 1.69-.64 3.2-1.76 4.31L9 14.36c-1.11 1.1-1.76 2.62-1.76 4.3V20h4v-1.35c0-1.69.64-3.2 1.76-4.31L16 10.72c1.11-1.1 1.76-2.62 1.76-4.3V4"/>
            <path d="M15.5 4h-7"/>
            <path d="M9 20h4"/>
            <path d="M12 2v2"/>
        </svg>`,
    household: `
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="#6b7280" stroke="white" stroke-width="1.5">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
            <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>`,
    valve: `
        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="#f59e0b" stroke="white" stroke-width="1.5">
            <path d="M12 12a5 5 0 0 0 5-5V3H7v4a5 5 0 0 0 5 5z"/>
            <path d="M12 12a5 5 0 0 0-5 5v4h10v-4a5 5 0 0 0-5-5z"/>
            <path d="M12 12a5 5 0 0 1 5 5v4H7v-4a5 5 0 0 1 5-5z"/>
            <path d="M12 12a5 5 0 0 1-5-5V3h10v4a5 5 0 0 1-5 5z"/>
            <path d="m19 12-2-2M5 12l2-2M19 12l2 2M5 12l-2 2"/>
        </svg>`,
};

// Generic Icon Creator
const createIcon = (svg: string) => {
    return L.divIcon({
        html: svg,
        className: 'bg-transparent border-0',
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    });
};

// --- Icon Definitions ---
const icons = {
    pump: createIcon(iconSvgs.pump),
    tank: createIcon(iconSvgs.tank),
    'test-point': createIcon(iconSvgs['test-point']),
    household: createIcon(iconSvgs.household),
    valve: createIcon(iconSvgs.valve),
    user: L.icon({
        iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
        iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
        shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    })
};

function renderAssetPopupContent(asset: Asset) {
    const details = asset.details || {};
    return `
        <div class="space-y-1 text-sm">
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
}

function renderUserMarkerPopupContent(marker: UserMarker) {
    return `
        <div class="space-y-1 text-sm">
            <h3 class="font-bold text-base">${marker.description}</h3>
            <p><strong>Latitude:</strong> ${marker.latitude.toFixed(5)}</p>
            <p><strong>Longitude:</strong> ${marker.longitude.toFixed(5)}</p>
            <p class="text-xs text-slate-500 pt-1">Created: ${marker.timestamp ? new Date((marker.timestamp as any).seconds * 1000).toLocaleString() : 'Just now'}</p>
        </div>
    `;
}

function MapEvents() {
    const { firestore } = useFirebase();

    useMapEvents({
        click: async (e) => {
            const description = prompt("Enter a description for this marker (e.g., 'Pump', 'Tank', 'Leak'):");
            if (description && firestore) {
                const { lat, lng } = e.latlng;
                try {
                    await addDoc(collection(firestore, "userMarkers"), {
                        latitude: lat,
                        longitude: lng,
                        description: description,
                        timestamp: serverTimestamp(),
                    });
                } catch (error) {
                    console.error("Error adding document: ", error);
                    alert("Could not save marker. Check console for details.");
                }
            }
        },
    });
    return null;
}


export function Map() {
    const { user, isUserLoading } = useUser();
    const { assets, isLoading: assetsLoading, error: assetsError } = useAssets('village01');
    const { markers: userMarkers, isLoading: markersLoading, error: markersError } = useUserMarkers();
    
    const isLoading = assetsLoading || markersLoading || isUserLoading;
    const error = assetsError || markersError;
    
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
        <MapContainer
            center={[26.8467, 80.9462]}
            zoom={14}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.google.com/permissions/geoguidelines.html">Google Maps</a>'
                url="https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
                subdomains={['mt0', 'mt1', 'mt2', 'mt3']}
            />
            <MapEvents />

            {/* Render System Assets */}
            {(assets || []).map(asset => {
                if (asset.type === 'pipeline' && asset.nodes && asset.nodes.length > 0) {
                    const positions = asset.nodes.map(node => [node.latitude, node.longitude] as L.LatLngExpression);
                    return (
                        <Polyline key={asset.assetId} positions={positions} color="#3b82f6" weight={3}>
                            <Popup>{renderAssetPopupContent(asset)}</Popup>
                        </Polyline>
                    );
                }
                
                if (asset.type === 'reservoir' && asset.nodes && asset.nodes.length > 0) {
                    const positions = asset.nodes.map(node => [node.latitude, node.longitude] as L.LatLngExpression);
                     return (
                        <Polygon key={asset.assetId} positions={positions} color="#60a5fa" fillColor="#bfdbfe">
                            <Popup>{renderAssetPopupContent(asset)}</Popup>
                        </Polygon>
                    );
                }

                const iconKey = asset.type as keyof typeof icons;
                if (asset.location && icons[iconKey]) {
                    return (
                        <Marker 
                            key={asset.assetId} 
                            position={[asset.location.latitude, asset.location.longitude]} 
                            icon={icons[iconKey]}
                        >
                            <Popup>{renderAssetPopupContent(asset)}</Popup>
                        </Marker>
                    );
                }
                
                return null;
            })}

            {/* Render User-created Markers */}
            {(userMarkers || []).map(marker => (
                 <Marker 
                    key={marker.id} 
                    position={[marker.latitude, marker.longitude]} 
                    icon={icons['user']}
                >
                    <Popup>{renderUserMarkerPopupContent(marker)}</Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}

