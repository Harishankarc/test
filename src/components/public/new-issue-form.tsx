
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Card } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import {
  Loader2,
  LocateFixed,
  Camera,
  Trash2,
  Lightbulb,
  Wrench,
  Droplets,
  Waves,
  Pipeline,
  Power,
  PowerOff,
  Hammer,
} from 'lucide-react';
import { Textarea } from '../ui/textarea';
import type { PublicIssue } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const issueCategories = {
    'Leakage': Waves,
    'Pipe Burst': Pipeline,
    'Water Quality': Droplets,
    'Pump Noise': Power,
    'No Water Supply': PowerOff,
    'Streetlight Out': Lightbulb,
    'Garbage Overflow': Trash2,
    'Blocked Drain': Waves,
    'Road Damage': Hammer,
    'Other': Wrench,
};

const formSchema = z.object({
  category: z.string({ required_error: 'Please select a category.' }),
  title: z.string().min(5, 'Title must be at least 5 characters.'),
  description: z.string().min(10, 'Please provide a more detailed description.'),
  urgency: z.enum(['Low', 'Medium', 'High']),
  location: z.object({
    latitude: z.number(),
    longitude: z.number(),
  }),
  manualLocation: z.string().optional(),
  mediaUrls: z.array(z.string()).optional(),
});

export function NewIssueForm({
  onSubmit,
}: {
  onSubmit: (data: Omit<PublicIssue, 'id' | 'submittedAt' | 'status' | 'userId'>) => void;
}) {
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      urgency: 'Medium',
      location: { latitude: 0, longitude: 0 },
    },
  });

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
          longitude: position.coords.longitude,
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
    if (values.location.latitude === 0 && values.location.longitude === 0) {
      toast({
        variant: 'destructive',
        title: 'Location Required',
        description: 'Please capture your GPS location before submitting.',
      });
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
              <FormLabel>Select Issue Category</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4"
                >
                  {Object.entries(issueCategories).map(([name, Icon]) => (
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
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Issue Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Streetlight out near temple" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Detailed Description</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Describe the issue in detail. What is happening? Where exactly is it?"
                  rows={4}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="manualLocation"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location Description</FormLabel>
              <FormDescription>
                Provide a landmark or address. Your GPS location will also be captured.
              </FormDescription>
              <FormControl>
                <div className="flex items-center gap-2">
                    <Input placeholder="e.g., Near the banyan tree on Main Road" {...field} />
                    <Button type="button" variant="outline" size="icon" onClick={handleGetLocation} disabled={isGettingLocation}>
                      {isGettingLocation ? <Loader2 className="animate-spin" /> : <LocateFixed />}
                    </Button>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
            control={form.control}
            name="urgency"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Urgency</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                                <SelectValue placeholder="Select the urgency level" />
                            </SelectTrigger>
                        </FormControl>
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
            <FormLabel>Upload Photo</FormLabel>
            <Button type="button" variant="outline" className="w-full">
                <Camera className="mr-2 h-4 w-4"/> Upload from Camera or Gallery
            </Button>
            <FormDescription>This feature is for demonstration purposes.</FormDescription>
        </FormItem>

        <Button type="submit" className="w-full">
          Submit Issue
        </Button>
      </form>
    </Form>
  );
}
