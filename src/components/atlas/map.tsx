
'use client';

import 'leaflet/dist/leaflet.css';
import React, { useRef, useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import type { LatLngExpression, Map as LeafletMap } from 'leaflet';
import L from 'leaflet';
import { useAssets } from '@/hooks/use-atlas-data';
import type { Asset } from '@/hooks/use-atlas-data';

// --- Custom Icon Definitions ---
const createIcon = (color: string, size: number = 15) => {
    return L.divIcon({
        html: `<svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="45" fill="${color}" stroke="white" stroke-width="10"/></svg>`,
        className: 'bg-transparent border-0',
        iconSize: [size, size],
        iconAnchor: [size/2, size/2],
    });
};

const iconStatusMap = {
    working: createIcon('#28a745', 20), // Green
    attention: createIcon('#ffc107', 20), // Yellow
    faulty: createIcon('#dc3545', 20), // Red
};

const getIconForAsset = (asset: Asset) => {
    if (asset.type === 'testPoint') {
        return iconStatusMap.attention;
    }
    return iconStatusMap[asset.status as keyof typeof iconStatusMap] || createIcon('#6c757d', 15); // Default gray
}

// The actual map component that renders the map and its layers.
function MapComponent({ villageId }: { villageId: string }) {
  const { data: assets, isLoading } = useAssets(villageId);

  if (isLoading) {
    return null; // Don't render layers until data is loaded
  }

  const pipelines = assets?.filter(a => a.type === 'pipeline' && a.path) || [];
  const markers = assets?.filter(a => a.type !== 'pipeline' && a.location) || [];

  return (
    <>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pipelines.map(pipeline => (
        <Polyline
            key={pipeline.id}
            pathOptions={{ color: '#2962FF', weight: 3 }}
            positions={pipeline.path as LatLngExpression[]}
        />
      ))}
      
      {markers.map(asset => (
        <Marker 
          key={asset.id} 
          position={[asset.location.latitude, asset.location.longitude]}
          icon={getIconForAsset(asset)}
        >
          <Popup>
            <div className="space-y-1">
                <h4 className="font-bold text-base">{asset.name}</h4>
                <p><strong>Type:</strong> <span className="capitalize">{asset.type}</span></p>
                <p><strong>Status:</strong> <span className="capitalize">{asset.status}</span></p>
                {asset.details?.flowRate && <p><strong>Flow:</strong> {asset.details.flowRate} L/min</p>}
                {asset.details?.ph !== undefined && <p><strong>pH:</strong> {asset.details.ph}</p>}
                {asset.details?.turbidity !== undefined && <p><strong>Turbidity:</strong> {asset.details.turbidity} NTU</p>}
                {asset.details?.description && <p>{asset.details.description}</p>}
                <p className="text-xs text-muted-foreground pt-1">Last updated: {new Date(asset.lastUpdated).toLocaleString()}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
}

// A wrapper component to solve the "Map container is already initialized" error
// by ensuring the map instance is stable across React re-renders in development.
export function Map() {
  const mapRef = useRef<LeafletMap | null>(null);
  const [mapContainer, setMapContainer] = useState<JSX.Element | null>(null);

  useEffect(() => {
    // This effect runs only once on mount to create the MapContainer.
    // It is stored in state, so it persists across hot-reloads.
    if (!mapRef.current) {
      setMapContainer(
        <MapContainer
          center={[16.505, 80.65]}
          zoom={14}
          scrollWheelZoom={false}
          style={{ height: '100%', width: '100%' }}
          whenCreated={map => { mapRef.current = map; }}
        >
          <MapComponent villageId="village_1" />
        </MapContainer>
      );
    }
    
    // Cleanup function to destroy the map instance when the component unmounts.
    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return <div style={{width: '100%', height: '100%'}}>{mapContainer}</div>;
}
