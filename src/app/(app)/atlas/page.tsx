import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Layers, MapPin, Pipette, RadioTower } from 'lucide-react';
import { Map } from '@/components/atlas/map';

export default function AtlasPage() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
      <div className="lg:col-span-3 h-[calc(100vh-10rem)]">
        <Card className="h-full">
            <CardHeader>
                <CardTitle>GIS Asset Dashboard</CardTitle>
                <CardDescription>Map-based view of all water supply assets.</CardDescription>
            </CardHeader>
            <CardContent className="h-[calc(100%-6rem)]">
                <div className="relative w-full h-full rounded-lg overflow-hidden border">
                    <Map />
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
             <div className="flex items-center gap-3 p-2 rounded-md bg-secondary/50">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="font-medium">Pipelines</span>
             </div>
             <div className="flex items-center gap-3 p-2 rounded-md bg-secondary/50">
                <RadioTower className="h-5 w-5 text-green-500" />
                <span className="font-medium">Pumps & Tanks</span>
             </div>
             <div className="flex items-center gap-3 p-2 rounded-md bg-secondary/50">
                <Pipette className="h-5 w-5 text-yellow-500" />
                <span className="font-medium">Test Points</span>
             </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
