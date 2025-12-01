'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React, { useState, useRef, useMemo } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, LocateFixed, Camera, Bot, Palette, Smell, TestTube, Wind } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import Image from 'next/image';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { analyzeWaterSampleImage } from '@/ai/flows/analyze-water-sample-image';

const formSchema = z.object({
  category: z.enum(['Unusual Colour', 'Muddy Appearance', 'Foul Smell', 'Strange Taste', 'Visible Particles', 'Other']),
  description: z.string().min(10, 'Please describe your observation in more detail.'),
  photoDataUri: z.string().optional(),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }),
});

type WaterQualityReportFormProps = {
    onSubmit: () => void;
}

export function WaterQualityReportForm({ onSubmit }: WaterQualityReportFormProps) {
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [aiAnalysis, setAiAnalysis] = useState<{interpretation: string; recommendation: string} | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      description: '',
      location: { latitude: 0, longitude: 0 },
      category: 'Unusual Colour',
    },
  });
  
  React.useEffect(() => {
    handleGetLocation();
  }, []);

  const handleGetLocation = () => {
    setIsGettingLocation(true);
    if (!navigator.geolocation) {
      toast({ variant: 'destructive', title: 'Geolocation is not supported by your browser.' });
      setIsGettingLocation(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        form.setValue('location', {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
        });
        toast({ title: 'Location captured successfully.' });
        setIsGettingLocation(false);
      },
      () => {
        toast({ variant: 'destructive', title: 'Unable to retrieve your location.' });
        setIsGettingLocation(false);
      }
    );
  };
  
  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        form.setValue('photoDataUri', result);
        handleAnalyzeImage(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeImage = async (photoDataUri: string) => {
    setIsAnalyzing(true);
    setAiAnalysis(null);
    try {
        const result = await analyzeWaterSampleImage({ photoDataUri });
        setAiAnalysis(result);
    } catch(e) {
        console.error(e);
        toast({ variant: 'destructive', title: 'AI analysis failed.' });
    } finally {
        setIsAnalyzing(false);
    }
  }


  async function handleFormSubmit(values: z.infer<typeof formSchema>) {
    if (values.location.latitude === 0) {
        toast({ variant: 'destructive', title: 'Location not captured.', description: 'Please capture your location before submitting.'});
        return;
    }
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log("Submitting water quality report (simulation):", values);
    setIsSubmitting(false);
    onSubmit();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        
        <FormField control={form.control} name="category" render={({ field }) => (
            <FormItem>
                <FormLabel>Observation Category</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl><SelectTrigger><SelectValue placeholder="Select what you observed" /></SelectTrigger></FormControl>
                    <SelectContent>
                        <SelectItem value="Unusual Colour">Unusual Colour</SelectItem>
                        <SelectItem value="Muddy Appearance">Muddy Appearance</SelectItem>
                        <SelectItem value="Foul Smell">Foul Smell</SelectItem>
                        <SelectItem value="Strange Taste">Strange Taste</SelectItem>
                        <SelectItem value="Visible Particles">Visible Particles</SelectItem>
                        <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                </Select>
                <FormMessage />
            </FormItem>
        )} />
       
        <FormField control={form.control} name="description" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl><Textarea placeholder="Describe what you see, smell, or taste..." {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />
        
        <FormItem>
            <FormLabel>Upload Photo</FormLabel>
            <div className="flex gap-4">
                <div className="w-1/2 aspect-square rounded-lg border border-dashed flex items-center justify-center bg-muted/50">
                    {imagePreview ? (
                        <Image src={imagePreview} alt="Water sample preview" width={200} height={200} className="object-contain h-full w-full rounded-lg" />
                    ) : (
                        <div className="text-center text-muted-foreground p-2">
                            <Camera className="h-8 w-8 mx-auto mb-1" />
                            <p className="text-xs">Upload a photo of the water or a test strip</p>
                        </div>
                    )}
                </div>
                <div className="w-1/2 space-y-2">
                    <Input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
                    <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                        <Camera className="mr-2 h-4 w-4"/> {imagePreview ? 'Change' : 'Upload'} Photo
                    </Button>
                    <FormDescription className="text-xs text-center">Optional. A photo helps the Panchayat understand the issue better.</FormDescription>
                </div>
            </div>
        </FormItem>

        {(isAnalyzing || aiAnalysis) && (
            <Alert variant={aiAnalysis?.recommendation.includes('not be safe') ? 'destructive' : 'default'}>
                <Bot className="h-4 w-4" />
                <AlertTitle className="flex items-center gap-2">
                    {isAnalyzing ? "AI Analysis in Progress..." : "AI Analysis Complete"}
                </AlertTitle>
                <AlertDescription>
                    {isAnalyzing && <Loader2 className="h-4 w-4 animate-spin" />}
                    {aiAnalysis && (
                        <div className="space-y-1 mt-2">
                           <p><strong>Interpretation:</strong> {aiAnalysis.interpretation}</p>
                           <p><strong>Recommendation:</strong> {aiAnalysis.recommendation}</p>
                        </div>
                    )}
                </AlertDescription>
            </Alert>
        )}
        
        <FormItem>
            <FormLabel>GPS Location</FormLabel>
            <div className="flex items-center gap-2">
                <Input 
                    value={form.getValues('location.latitude') !== 0 ? `${form.getValues('location.latitude').toFixed(5)}, ${form.getValues('location.longitude').toFixed(5)}` : 'No location captured'} 
                    readOnly 
                    className="bg-muted"
                />
                <Button type="button" variant="outline" size="icon" onClick={handleGetLocation} disabled={isGettingLocation}>
                    {isGettingLocation ? <Loader2 className="animate-spin" /> : <LocateFixed />}
                </Button>
            </div>
            <FormDescription>Your current location will be submitted with the report.</FormDescription>
        </FormItem>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : 'Submit Report'}
        </Button>
      </form>
    </Form>
  );
}
