import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Layers, MapPin, Pipette, RadioTower } from 'lucide-react';

export default function AtlasPage() {
  const mapImage = PlaceHolderImages.find(img => img.id === 'map-placeholder');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-full">
      <div className="lg:col-span-3 h-[calc(100vh-10rem)]">
        <Card className="h-full">
            <CardHeader>
                <CardTitle>GIS Asset Dashboard</CardTitle>
                <CardDescription>Map-based view of all water supply assets.</CardDescription>
            </CardHeader>
            <CardContent className="h-[calc(100%-6rem)]">
                {mapImage ? (
                <div className="relative w-full h-full rounded-lg overflow-hidden border">
                    <Image
                    src={mapImage.imageUrl}
                    alt={mapImage.description}
                    fill
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={mapImage.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                        <h3 className="text-lg font-bold">Village Asset Map</h3>
                        <p className="text-sm">Note: This is a placeholder map. Integrate with a real GIS provider for live data.</p>
                    </div>
                </div>
                ) : (
                <div className="w-full h-full bg-muted rounded-lg flex items-center justify-center">
                    <p>Map placeholder image not found.</p>
                </div>
                )}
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
