'use client';

import 'leaflet/dist/leaflet.css';
import React, { useRef, useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import type { LatLngExpression, Map as LeafletMap } from 'leaflet';
import L from 'leaflet';
import { usePipelines, usePumpsAndTanks, useTestPoints } from '@/hooks/use-atlas-data';

// --- Custom Icon Definitions ---
const createIcon = (color: string, size: number = 15) => {
    return L.divIcon({
        html: `<svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="50" fill="${color}" stroke="white" stroke-width="10"/></svg>`,
        className: 'bg-transparent border-0',
        iconSize: [size, size],
        iconAnchor: [size/2, size/2],
    });
};

const pumpIconWorking = createIcon('#64DD17', 20);
const pumpIconFaulty = createIcon('#D32F2F', 20);
const testPointIcon = createIcon('#FFC107', 15);

// The actual map component that renders the map and its layers.
// It is designed to be simple and receive its state from the wrapper.
function MapComponent() {
  const center: LatLngExpression = [16.505, 80.65];
  const { data: pipelines, isLoading: pipelinesLoading } = usePipelines();
  const { data: pumpsAndTanks, isLoading: pumpsLoading } = usePumpsAndTanks();
  const { data: testPoints, isLoading: testPointsLoading } = useTestPoints();

  if (pipelinesLoading || pumpsLoading || testPointsLoading) {
    return <div>Loading map data...</div>;
  }

  return (
    <>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {pipelines && pipelines.map(pipeline => (
        <Polyline
            key={pipeline.id}
            pathOptions={{ color: '#2962FF', weight: 3 }}
            positions={pipeline.path as LatLngExpression[]}
        />
      ))}
      
      {pumpsAndTanks && pumpsAndTanks.map(asset => (
        <Marker 
          key={asset.id} 
          position={asset.coordinates as LatLngExpression}
          icon={asset.status === 'working' ? pumpIconWorking : pumpIconFaulty}
        >
          <Popup>
            <div dangerouslySetInnerHTML={{ __html: asset.description }} />
          </Popup>
        </Marker>
      ))}

      {testPoints && testPoints.map(point => (
        <Marker 
          key={point.id} 
          position={point.coordinates as LatLngExpression} 
          icon={testPointIcon}
        >
          <Popup>
             <div dangerouslySetInnerHTML={{ __html: point.description }} />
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
          <MapComponent />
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
