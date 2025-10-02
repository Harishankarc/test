'use client';

import React, { useRef, useEffect } from 'react';
import mapboxgl, { LngLatLike } from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// Set the Mapbox access token from environment variables.
// IMPORTANT: This token is public and safe to be on the client-side.
// Mapbox uses this token to associate API requests with your account.
mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

// --- Sample Data ---
// In a real application, this data would be fetched from a database like Firestore.
const sampleData = {
  pipelines: {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: {},
        geometry: {
          type: 'LineString',
          coordinates: [
            [80.645, 16.505],
            [80.650, 16.508],
            [80.655, 16.502],
            [80.660, 16.509],
          ],
        },
      },
    ],
  },
  pumpsAndTanks: [
    {
        id: 'p1',
        coordinates: [80.65, 16.5] as LngLatLike,
        status: 'working',
        description: '<strong>Village Water Tank</strong><p>Capacity: 50,000L<br/>Status: Working Fine</p>',
    },
    {
        id: 'p2',
        coordinates: [80.658, 16.505] as LngLatLike,
        status: 'faulty',
        description: '<strong>Pump Station 1</strong><p>Status: Faulty (Low Pressure)<br/>Last Maintained: 2024-07-15</p>',
    }
  ],
  testPoints: [
      {
          id: 't1',
          coordinates: [80.648, 16.503] as LngLatLike,
          description: '<strong>Test Point 1</strong><p>Last Test: 2024-07-29<br/>pH: 7.2<br/>Turbidity: 0.8 NTU<br/>Chlorine: 0.6 ppm</p>'
      },
      {
          id: 't2',
          coordinates: [80.656, 16.506] as LngLatLike,
          description: '<strong>Test Point 2</strong><p>Last Test: 2024-07-29<br/>pH: 7.4<br/>Turbidity: 0.5 NTU<br/>Chlorine: 0.8 ppm</p>'
      }
  ]
};

export function Map() {
  // useRef hooks are used to hold references to the map container DOM element
  // and the Mapbox map instance. This prevents them from being recreated on every render.
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  // The useEffect hook ensures that the map initialization code runs only once
  // after the component has mounted. The empty dependency array [] is key to this.
  useEffect(() => {
    if (map.current || !mapContainer.current) return; // Initialize map only once

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v11', // Atlas-style background
      center: [80.65, 16.505], // Centered on the sample data area
      zoom: 13,
    });
    
    const mapInstance = map.current;

    // The 'load' event listener ensures that we only try to add sources and layers
    // after the map's initial resources have been fully loaded.
    mapInstance.on('load', () => {

        // --- Add Pipeline Layer ---
        // 1. Add a 'source' of data for the pipelines. A source is a reusable data definition.
        //    Here, we're using a 'geojson' source type.
        mapInstance.addSource('pipelines', {
            type: 'geojson',
            data: sampleData.pipelines as any,
        });

        // 2. Add a 'layer' to visually represent the data from the 'pipelines' source.
        //    The 'type' is 'line', and we style it with a blue color and width.
        mapInstance.addLayer({
            id: 'pipelines-layer',
            type: 'line',
            source: 'pipelines',
            layout: {
                'line-join': 'round',
                'line-cap': 'round',
            },
            paint: {
                'line-color': '#2962FF', // Deep blue color for pipelines
                'line-width': 3,
            },
        });

        // --- Add Pump & Tank Markers ---
        // We iterate over the sample data to create a custom HTML marker for each item.
        sampleData.pumpsAndTanks.forEach(asset => {
            const el = document.createElement('div');
            el.className = 'marker';
            // Marker color is determined by the asset's status. This is a simple way
            // to create data-driven styling for markers.
            el.style.backgroundColor = asset.status === 'working' ? '#64DD17' : '#D32F2F'; // Green for working, Red for faulty
            el.style.width = '15px';
            el.style.height = '15px';
            el.style.borderRadius = '50%';
            el.style.border = '2px solid white';
            el.style.boxShadow = '0 0 5px rgba(0,0,0,0.5)';


            new mapboxgl.Marker(el)
                .setLngLat(asset.coordinates)
                // A popup is created and associated with the marker.
                .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(asset.description))
                .addTo(mapInstance);
        });

        // --- Add Test Point Markers ---
        // These markers indicate sensor locations for water quality testing.
        sampleData.testPoints.forEach(point => {
            const el = document.createElement('div');
            el.className = 'marker';
            el.style.backgroundColor = '#FFC107'; // Yellow color for test points
            el.style.width = '12px';
            el.style.height = '12px';
            el.style.borderRadius = '50%';
            el.style.border = '2px solid white';

            new mapboxgl.Marker(el)
                .setLngLat(point.coordinates)
                .setPopup(new mapboxgl.Popup({ offset: 25 }).setHTML(point.description))
                .addTo(mapInstance);
        });
    });

    // Clean up on unmount: this is important to prevent memory leaks.
    return () => map.current?.remove();
  }, []);

  // The div with the ref is where the map will be rendered.
  return <div ref={mapContainer} className="w-full h-full rounded-lg" />;
}
