'use client';

import 'leaflet/dist/leaflet.css';
import React from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';
import L from 'leaflet';

// --- Sample Data ---
// In a real application, this data would be fetched from a database like Firestore.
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
// This creates custom Leaflet icons for our different asset types and statuses.
const createIcon = (color: string, size: number = 15) => {
    return L.divIcon({
        html: `<svg width="${size}" height="${size}" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg"><circle cx="50" cy="50" r="50" fill="${color}" stroke="white" stroke-width="10"/></svg>`,
        className: 'bg-transparent border-0',
        iconSize: [size, size],
        iconAnchor: [size/2, size/2],
    });
};

const pumpIconWorking = createIcon('#64DD17', 20); // Green
const pumpIconFaulty = createIcon('#D32F2F', 20); // Red
const testPointIcon = createIcon('#FFC107', 15); // Yellow

export function Map() {
  // Center of the map, using Leaflet's [lat, lng] format.
  const center: LatLngExpression = [16.505, 80.65];

  // The MapContainer component initializes the map. It only runs once when the component mounts.
  // The `style` prop ensures the map takes up the full space of its parent container.
  return (
    <MapContainer center={center} zoom={14} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
      {/* TileLayer defines the background map. We're using OpenStreetMap, which is free. */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {/* --- Render Pipelines --- */}
      {/* We map over our sample pipeline data to create a Polyline for each. */}
      {/* A Polyline is a line that connects a series of geographical points. */}
      <Polyline
        pathOptions={{ color: '#2962FF', weight: 3 }} // Blue color for pipelines
        positions={sampleData.pipelines as LatLngExpression[]}
      />

      {/* --- Render Pump & Tank Markers --- */}
      {/* We iterate over the pumps and tanks data to create a Marker for each asset. */}
      {sampleData.pumpsAndTanks.map(asset => (
        <Marker 
          key={asset.id} 
          position={asset.coordinates}
          // The icon is chosen based on the asset's status.
          icon={asset.status === 'working' ? pumpIconWorking : pumpIconFaulty}
        >
          {/* Popup displays information when a marker is clicked. */}
          <Popup>
            <div dangerouslySetInnerHTML={{ __html: asset.description }} />
          </Popup>
        </Marker>
      ))}

       {/* --- Render Test Point Markers --- */}
       {/* We do the same for test points, using the custom yellow icon. */}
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
    </MapContainer>
  );
}
