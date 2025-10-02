'use client';

import 'leaflet/dist/leaflet.css';
import React, { useState, useRef, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import type { LatLngExpression, Map as LeafletMap } from 'leaflet';
import L from 'leaflet';

// --- Sample Data ---
const sampleData = {
  pipelines: [
    [
      [16.505, 80.645],
      [16.508, 80.650],
      [16.502, 80.655],
      [16.509, 80.660],
    ],
  ],
  pumpsAndTanks: [
    {
        id: 'p1',
        coordinates: [16.5, 80.65] as LatLngExpression,
        status: 'working',
        description: '<strong>Village Water Tank</strong><p>Capacity: 50,000L<br/>Status: Working Fine</p>',
    },
    {
        id: 'p2',
        coordinates: [16.505, 80.658] as LatLngExpression,
        status: 'faulty',
        description: '<strong>Pump Station 1</strong><p>Status: Faulty (Low Pressure)<br/>Last Maintained: 2024-07-15</p>',
    }
  ],
  testPoints: [
      {
          id: 't1',
          coordinates: [16.503, 80.648] as LatLngExpression,
          description: '<strong>Test Point 1</strong><p>Last Test: 2024-07-29<br/>pH: 7.2<br/>Turbidity: 0.8 NTU<br/>Chlorine: 0.6 ppm</p>'
      },
      {
          id: 't2',
          coordinates: [16.506, 80.656] as LatLngExpression,
          description: '<strong>Test Point 2</strong><p>Last Test: 2024-07-29<br/>pH: 7.4<br/>Turbidity: 0.5 NTU<br/>Chlorine: 0.8 ppm</p>'
      }
  ]
};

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

  return (
    <>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Polyline
        pathOptions={{ color: '#2962FF', weight: 3 }}
        positions={sampleData.pipelines as LatLngExpression[]}
      />
      {sampleData.pumpsAndTanks.map(asset => (
        <Marker 
          key={asset.id} 
          position={asset.coordinates}
          icon={asset.status === 'working' ? pumpIconWorking : pumpIconFaulty}
        >
          <Popup>
            <div dangerouslySetInnerHTML={{ __html: asset.description }} />
          </Popup>
        </Marker>
      ))}
      {sampleData.testPoints.map(point => (
        <Marker 
          key={point.id} 
          position={point.coordinates} 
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