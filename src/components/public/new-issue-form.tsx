'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, LocateFixed, Camera, MapPin, ShieldAlert, Waves, Droplets, Power, PowerOff, Lightbulb, Trash2, Road, MessageSquare, type LucideIcon } from 'lucide-react';
import { PublicIssue } from '@/lib/placeholder-data';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { cn } from '@/lib/utils';
import { Card } from '../ui/card';

const formSchema = z.object({
  category: z.enum([
    'Leakage', 'Pipe Burst', 'Water Quality', 'Pump Noise', 'No Water Supply',
    'Streetlight Out', 'Garbage Overflow', 'Blocked Drain', 'Road Damage', 'Other'
  ]),
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(10, 'Please provide more details.'),
  urgency: z.enum(['Low', 'Medium', 'High']).default('Medium'),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }),
  manualLocation: z.string().optional(),
  media: z.array(z.string()).optional(), // For storing data URIs of images
});

type NewIssueFormProps = {
  onSubmit: (data: Omit<PublicIssue, 'id' | 'submittedAt' | 'status' | 'userId'>) => void;
};

const issueCategories: { name: PublicIssue['category'], icon: LucideIcon }[] = [
    { name: 'No Water Supply', icon: PowerOff },
    { name: 'Water Quality', icon: Droplets },
    { name: 'Leakage', icon: ShieldAlert },
    { name: 'Pipe Burst', icon: Waves },
    { name: 'Pump Noise', icon: Power },
    { name: 'Streetlight Out', icon: Lightbulb },
    { name: 'Garbage Overflow', icon: Trash2 },
    { name: 'Blocked Drain', icon: Waves },
    { name: 'Road Damage', icon: Road },
    { name: 'Other', icon: MessageSquare },
];

export function NewIssueForm({ onSubmit }: NewIssueFormProps) {
  const [isPending, startTransition] = React.useTransition();
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      title: '',
      description: '',
      urgency: 'Medium',
      location: { latitude: 0, longitude: 0 },
      manualLocation: '',
      media: [],
    },
  });

  const handleGetLocation = () => {
    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        form.setValue('location', {
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
        });
        toast({ title: 'Location captured!' });
        setIsGettingLocation(false);
      },
      () => {
        toast({ variant: 'destructive', title: 'Could not get your location.' });
        setIsGettingLocation(false);
      }
    );
  };
  
  function onFormSubmit(values: z.infer<typeof formSchema>) {
    if (values.location.latitude === 0) {
        toast({ variant: 'destructive', title: 'Please capture your location.' });
        return;
    }
    startTransition(() => {
        onSubmit(values);
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onFormSubmit)} className="space-y-8">
        
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Select Issue Category</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
                >
                  {issueCategories.map(({ name, icon: Icon }) => (
                    <FormItem key={name}>
                      <FormControl>
                        <RadioGroupItem value={name} className="sr-only" />
                      </FormControl>
                      <Label>
                        <Card className={cn("cursor-pointer p-4 text-center space-y-2 hover:border-primary transition-colors", field.value === name && "border-primary bg-primary/10")}>
                           <Icon className="h-8 w-8 mx-auto text-primary" />
                           <span className="text-sm font-medium">{name}</span>
                        </Card>
                      </Label>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField control={form.control} name="title" render={({ field }) => ( <FormItem><FormLabel>Issue Title</FormLabel><FormControl><Input placeholder="e.g., Main pipe leaking near temple" {...field} /></FormControl><FormMessage /></FormItem> )} />
        <FormField control={form.control} name="description" render={({ field }) => ( <FormItem><FormLabel>Describe the Issue</FormLabel><FormControl><Textarea placeholder="Provide details about what you are seeing..." {...field} rows={4} /></FormControl><FormMessage /></FormItem> )} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
                control={form.control}
                name="urgency"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Urgency</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Select urgency level" /></SelectTrigger></FormControl>
                            <SelectContent>
                                <SelectItem value="Low">Low</SelectItem>
                                <SelectItem value="Medium">Medium</SelectItem>
                                <SelectItem value="High">High</SelectItem>
                            </SelectContent>
                        </Select>
                        <FormDescription>How critical is this issue?</FormDescription>
                        <FormMessage />
                    </FormItem>
                )}
            />
            <FormItem>
                <FormLabel>Media Upload</FormLabel>
                <Button type="button" variant="outline" className="w-full">
                    <Camera className="mr-2 h-4 w-4"/> Upload Photo/Video
                </Button>
                <FormDescription>This feature is for demonstration purposes.</FormDescription>
            </FormItem>
        </div>

        <div className="space-y-4 p-4 border rounded-lg">
             <h3 className="font-semibold">Location Details</h3>
             <FormField control={form.control} name="manualLocation" render={({ field }) => ( <FormItem><FormLabel>Landmark / Manual Location</FormLabel><FormControl><Input placeholder="e.g., Behind bus stop, in front of temple" {...field} /></FormControl><FormDescription>Provide a landmark to help us find the location.</FormDescription><FormMessage /></FormItem> )} />
             <FormItem>
                <FormLabel>GPS Location</FormLabel>
                <div className="flex items-center gap-2">
                    <div className="flex-1 h-10 px-3 py-2 rounded-md border border-input bg-muted text-sm flex items-center">
                        <MapPin className="mr-2 h-4 w-4 text-muted-foreground"/>
                        {form.getValues('location.latitude') !== 0 ? `${form.getValues('location.latitude').toFixed(5)}, ${form.getValues('location.longitude').toFixed(5)}` : 'No location captured'} 
                    </div>
                    <Button type="button" variant="outline" size="icon" onClick={handleGetLocation} disabled={isGettingLocation}>
                        {isGettingLocation ? <Loader2 className="animate-spin" /> : <LocateFixed />}
                    </Button>
                </div>
                <FormDescription>Click the button to capture your current location.</FormDescription>
            </FormItem>
        </div>
        
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : 'Submit Issue'}
        </Button>
      </form>
    </Form>
  );
}
