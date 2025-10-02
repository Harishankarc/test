
'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, MapPin, Pipette, RadioTower } from 'lucide-react';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';
import React from 'react';


export default function AtlasPage() {
  // Dynamically import the Map component with SSR turned off.
  // The useMemo hook ensures that the component is only loaded once.
  const DynamicMap = React.useMemo(() => dynamic(
    () => import('@/components/atlas/map').then((mod) => mod.Map), 
    {
      ssr: false,
      loading: () => <Skeleton className="h-full w-full" />,
    }
  ), []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
      <div className="lg:col-span-3 h-[calc(100vh-10rem)]">
        <Card className="h-full flex flex-col">
            <CardHeader>
                <CardTitle>GIS Asset Dashboard</CardTitle>
                <CardDescription>Map-based view of all water supply assets.</CardDescription>
            </CardHeader>
            <CardContent className="flex-1 p-0">
                <div className="relative w-full h-full rounded-b-lg overflow-hidden">
                    <DynamicMap />
                </div>
            </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Layers /> Map Layers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center gap-3 p-3 rounded-md bg-secondary/50 border border-transparent ring-2 ring-primary/50">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="font-medium">Pipelines</span>
             </div>
             <div className="flex items-center gap-3 p-3 rounded-md bg-secondary/50 border border-transparent ring-2 ring-green-500/50">
                <RadioTower className="h-5 w-5 text-green-500" />
                <span className="font-medium">Pumps & Tanks</span>
             </div>
             <div className="flex items-center gap-3 p-3 rounded-md bg-secondary/50 border border-transparent ring-2 ring-yellow-500/50">
                <Pipette className="h-5 w-5 text-yellow-500" />
                <span className="font-medium">Test Points</span>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
