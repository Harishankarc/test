'use client';

import React, { useState, useRef, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { Camera, Bot, Upload, Loader2, MapPin } from 'lucide-react';
import Image from 'next/image';
import { locateImage } from '@/ai/flows/locate-image-flow';
import type { LocateImageOutput } from '@/ai/schemas';
import { GoogleMap, useJsApiLoader, MarkerF } from '@react-google-maps/api';

const containerStyle = {
  width: '100%',
  height: '100%',
  borderRadius: '0.5rem',
};

const defaultCenter = {
  lat: 20.5937,
  lng: 78.9629,
};

export default function PhotoLocatorPage() {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isPending, startTransition] = React.useTransition();
  const [analysisResult, setAnalysisResult] = useState<LocateImageOutput | null>(null);
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
  });

  const mapCenter = useMemo(() => {
    if (analysisResult && analysisResult.latitude !== 0) {
      return { lat: analysisResult.latitude, lng: analysisResult.longitude };
    }
    return defaultCenter;
  }, [analysisResult]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setImageFile(file);
      setAnalysisResult(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeClick = () => {
    if (!imagePreview) {
      toast({
        title: 'No Image Selected',
        description: 'Please upload an image first.',
        variant: 'destructive',
      });
      return;
    }

    startTransition(async () => {
      try {
        const result = await locateImage({ photoDataUri: imagePreview });
        if(result.latitude === 0 && result.longitude === 0) {
            toast({
                title: 'Location Not Found',
                description: 'The AI could not determine the location from the image.',
                variant: 'destructive',
            });
            setAnalysisResult(null);
        } else {
            setAnalysisResult(result);
            toast({
                title: 'Location Found!',
                description: `Identified: ${result.locationName}`,
            });
        }
      } catch (error) {
        console.error('Error analyzing image:', error);
        toast({
          title: 'Analysis Failed',
          description: 'Could not get location from the image. Please try again.',
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 h-full">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Camera className="h-6 w-6 text-primary" />
            1. Upload Image
          </CardTitle>
          <CardDescription>Select a photo of a location to identify and map it.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              className="hidden"
            />
            <Button
              variant="outline"
              className="w-full"
              onClick={() => fileInputRef.current?.click()}
              disabled={isPending}
            >
              <Upload className="mr-2 h-4 w-4" />
              {imageFile ? 'Change Image' : 'Select an Image'}
            </Button>
          </div>
          <div className="aspect-video w-full rounded-lg border border-dashed flex items-center justify-center bg-muted/50">
            {imagePreview ? (
              <Image
                src={imagePreview}
                alt="Image preview"
                width={600}
                height={400}
                className="object-contain h-full w-full rounded-lg"
              />
            ) : (
              <div className="text-center text-muted-foreground p-4">
                <Camera className="h-10 w-10 mx-auto mb-2" />
                <p>Image preview will appear here</p>
              </div>
            )}
          </div>
          <Button onClick={handleAnalyzeClick} disabled={isPending || !imagePreview} className="w-full">
            {isPending ? (
              <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Analyzing...</>
            ) : (
              <><Bot className="mr-2 h-4 w-4" />Analyze and Locate</>
            )}
          </Button>
        </CardContent>
      </Card>
      <Card className="flex flex-col">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-6 w-6 text-primary" />
            2. View Location
          </CardTitle>
          <CardDescription>
            {analysisResult ? `AI identified location: ${analysisResult.locationName}` : 'The identified location will be shown on the map below.'}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          {loadError && <div className="h-full w-full flex items-center justify-center text-destructive">Error loading maps.</div>}
          {!isLoaded && (
            <div className="h-full w-full bg-muted flex items-center justify-center rounded-lg">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )}
          {isLoaded && (
            <GoogleMap
              mapContainerStyle={containerStyle}
              center={mapCenter}
              zoom={analysisResult && analysisResult.latitude !== 0 ? 15 : 5}
              options={{
                mapTypeControl: false,
                streetViewControl: false,
                fullscreenControl: false,
              }}
            >
              {analysisResult && analysisResult.latitude !== 0 && <MarkerF position={mapCenter} title={analysisResult.locationName} />}
            </GoogleMap>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
