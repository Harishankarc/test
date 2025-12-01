
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React, { useState, useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, LocateFixed, Camera, Waves, Droplets, Power, Lightbulb, Trash2, CircleSlash, CircleAlert, HelpCircle, PowerOff } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import type { PublicIssue } from '@/lib/placeholder-data';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Card } from '../ui/card';
import { Label } from '../ui/label';
import { cn } from '@/lib/utils';

const issueCategories = {
    'Leakage': Waves,
    'Pipe Burst': CircleAlert,
    'Water Quality': Droplets,
    'Pump Noise': Power,
    'No Water Supply': PowerOff,
    'Streetlight Out': Lightbulb,
    'Garbage Overflow': Trash2,
    'Blocked Drain': Waves,
    'Road Damage': CircleSlash,
    'Other': HelpCircle,
} as const;

const formSchema = z.object({
  category: z.enum(Object.keys(issueCategories) as [keyof typeof issueCategories]),
  title: z.string().min(5, 'Please provide a more descriptive title.'),
  description: z.string().min(10, 'Please describe the issue in more detail.'),
  urgency: z.enum(['Low', 'Medium', 'High']),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }),
  manualLocation: z.string().optional(),
  mediaUrls: z.array(z.string()).optional(),
});

type NewIssueFormProps = {
    onSubmit: (data: Omit<PublicIssue, 'id' | 'submittedAt' | 'status' | 'userId'>) => void;
}

export function NewIssueForm({ onSubmit }: NewIssueFormProps) {
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: 'Leakage',
      title: '',
      description: '',
      urgency: 'Medium',
      location: { latitude: 0, longitude: 0 },
      manualLocation: '',
      mediaUrls: [],
    },
  });

  useEffect(() => {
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


  function handleFormSubmit(values: z.infer<typeof formSchema>) {
    if (values.location.latitude === 0) {
        toast({ variant: 'destructive', title: 'Location not captured.', description: 'Please capture your location before submitting.'});
        return;
    }
    onSubmit(values);
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem className="space-y-3">
              <FormLabel>Issue Category</FormLabel>
              <FormDescription>Select the category that best describes the issue.</FormDescription>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
                >
                    {Object.entries(issueCategories).map(([name, Icon]) => (
                        <FormItem key={name} className="flex items-center space-x-3 space-y-0">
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

        <FormField control={form.control} name="title" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Title</FormLabel>
                <FormControl><Input placeholder="e.g., Streetlight near temple is out" {...field} /></FormControl>
                <FormDescription>A short, clear title for the issue.</FormDescription>
                <FormMessage />
            </FormItem> 
        )} />
       
        <FormField control={form.control} name="description" render={({ field }) => ( 
            <FormItem>
                <FormLabel>Description</FormLabel>
                <FormControl><Textarea placeholder="Describe what you see in more detail..." {...field} /></FormControl>
                <FormMessage />
            </FormItem> 
        )} />

        <FormField
            control={form.control}
            name="manualLocation"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Location Description</FormLabel>
                     <div className="flex items-center gap-2">
                        <FormControl>
                           <Input placeholder="e.g., Near the big banyan tree" {...field} />
                        </FormControl>
                        <Button type="button" variant="outline" size="icon" onClick={handleGetLocation} disabled={isGettingLocation}>
                            {isGettingLocation ? <Loader2 className="animate-spin" /> : <LocateFixed />}
                        </Button>
                    </div>
                    <FormDescription>Describe the location and/or use GPS.</FormDescription>
                    <FormMessage />
                </FormItem>
            )}
        />
        
        <FormItem>
            <FormLabel>Upload Photos/Videos</FormLabel>
            <Button type="button" variant="outline" className="w-full">
                <Camera className="mr-2 h-4 w-4"/> Upload Media
            </Button>
            <FormDescription>This feature is for demonstration purposes.</FormDescription>
        </FormItem>

        <FormField control={form.control} name="urgency" render={({ field }) => (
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
                <FormMessage />
            </FormItem>
        )} />

        <Button type="submit" className="w-full">
            Submit Issue
        </Button>
      </form>
    </Form>
  );
}
