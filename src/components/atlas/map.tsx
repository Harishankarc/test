
'use client';

import React from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import { useAssets } from '@/hooks/use-atlas-data';
import type { Asset } from '@/hooks/use-atlas-data';

// Fix for default icon issue with Webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const statusColors = {
    working: '#22c55e', // green-500
    attention: '#f59e0b', // amber-500
    faulty: '#ef4444', // red-500
};

const getAssetIcon = (asset: Asset) => {
    const color = statusColors[asset.status] || '#9ca3af'; // gray-400 for default

    const iconHtml = `
    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="${color}" stroke="white" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-map-pin">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
    </svg>
    `;

    return L.divIcon({
        html: iconHtml,
        className: '', // important to have an empty class name
        iconSize: [32, 32],
        iconAnchor: [16, 32],
        popupAnchor: [0, -32],
    });
};


function MapComponent({ assets }: { assets: Asset[] }) {
    return (
        <MapContainer
            center={[26.8467, 80.9462]}
            zoom={13}
            style={{ height: '100%', width: '100%' }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.google.com/permissions/geoguidelines.html">Google Maps</a>'
                url="https://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
                subdomains={['mt0', 'mt1', 'mt2', 'mt3']}
            />
            {assets.map(asset => {
                if (asset.type === 'pipeline' && asset.nodes && asset.nodes.length > 0) {
                    const positions = asset.nodes.map(node => [node.latitude, node.longitude] as L.LatLngExpression);
                    return <Polyline key={asset.assetId} positions={positions} color="blue" />;
                }

                if (asset.location) {
                    return (
                        <Marker key={asset.assetId} position={[asset.location.latitude, asset.location.longitude]} icon={getAssetIcon(asset)}>
                            <Popup>
                                <div className="space-y-1">
                                    <h3 className="font-bold">{asset.name}</h3>
                                    <p><b>Type:</b> {asset.type}</p>
                                    <p><b>Status:</b> <span style={{ color: statusColors[asset.status] }}>{asset.status}</span></p>
                                    <p><b>Last Updated:</b> {new Date(asset.lastUpdated).toLocaleString()}</p>
                                    {asset.details?.flowRate && <p><b>Flow Rate:</b> {asset.details.flowRate} L/min</p>}
                                    {asset.details?.pressure && <p><b>Pressure:</b> {asset.details.pressure} bar</p>}
                                    {asset.details?.pumpRunningHours && <p><b>Run Hours:</b> {asset.details.pumpRunningHours}h</p>}
                                </div>
                            </Popup>
                        </Marker>
                    );
                }
                return null;
            })}
        </MapContainer>
    );
}

export function Map() {
    const { assets, isLoading, error } = useAssets('village01');

    if (isLoading) {
        return <div className="h-full w-full bg-muted animate-pulse flex items-center justify-center">Loading Map Data...</div>;
    }

    if (error) {
        return <div className="h-full w-full flex items-center justify-center text-destructive">Error: {error.message}</div>;
    }

    if (!assets) {
        return <div className="h-full w-full flex items-center justify-center text-muted-foreground">No asset data available.</div>;
    }
    
    return <MapComponent assets={assets} />;
}
