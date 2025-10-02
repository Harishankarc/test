'use client';

import dynamic from 'next/dynamic';
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';

// Dynamically import the Map component with SSR disabled.
// This is crucial for client-side libraries like Leaflet that need access to the `window` object.
export const DynamicMap = dynamic(() => import('./map').then((mod) => mod.Map), {
  ssr: false,
  // Provide a loading component to show while the map is being imported.
  loading: () => <Skeleton className="h-full w-full" />,
});
