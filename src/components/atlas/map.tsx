'use client';

import React, { useRef, useEffect } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

mapboxgl.accessToken = process.env.NEXT_PUBLIC_MAPBOX_TOKEN!;

export function Map() {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (map.current || !mapContainer.current) return; // initialize map only once

    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v11',
      center: [78.9629, 20.5937],
      zoom: 4,
    });

    // Add marker
    new mapboxgl.Marker()
      .setLngLat([80.65, 16.5])
      .setPopup(new mapboxgl.Popup().setText('Village Water Tank – Working Fine'))
      .addTo(map.current);

    // Clean up on unmount
    return () => map.current?.remove();
  }, []);

  return <div ref={mapContainer} className="w-full h-full rounded-lg" />;
}
