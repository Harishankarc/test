'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Camera, LocateFixed, LucideIcon, Waves, AlertTriangle, Droplet, Power, PowerOff, Lightbulb, Trash2, Wrench, CircleAlert } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Card } from '../ui/card';
import { cn } from '@/lib/utils';
import { Label } from '../ui/label';

const issueCategories = {
    'Leakage': Waves,
    'Pipe Burst': AlertTriangle,
    'Water Quality': Droplet,
    'Pump Noise': Power,
    'No Water Supply': PowerOff,
    'Streetlight Out': Lightbulb,
    'Garbage Overflow': Trash2,
    'Blocked Drain': Waves,
    'Road Damage': Wrench,
    'Other': CircleAlert,
} as const;
type IssueCategory = keyof typeof issueCategories;


const formSchema = z.object({
    category: z.string().min(1, 'Please select a category.'),
    title: z.string().min(5, 'Title must be at least 5 characters long.'),
    description: z.string().min(10, 'Description must be at least 10 characters long.'),
    urgency: z.enum(['Low', 'Medium', 'High']),
    location: z.object({
        latitude: z.number(),
        longitude: z.number(),
    }),
    manualLocationDescription: z.string().optional(),
});

type NewIssueFormProps = {
  onSubmit: (data: z.infer<typeof formSchema>) => void;
};

export function NewIssueForm({ onSubmit }: NewIssueFormProps) {
  const [isPending, startTransition] = React.useTransition();
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: '',
      title: '',
      description: '',
      urgency: 'Medium',
      location: { latitude: 0, longitude: 0 },
      manualLocationDescription: '',
    },
  });

  const handleGetLocation = () => {
    setIsGettingLocation(true);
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
        toast({
          variant: 'destructive',
          title: 'Could not get location.',
          description: 'Please enable location services in your browser.',
        });
        setIsGettingLocation(false);
      }
    );
  };
  
  function onFormSubmit(values: z.infer<typeof formSchema>) {
    if (values.location.latitude === 0 && values.location.longitude === 0) {
        toast({
            variant: 'destructive',
            title: 'Location Required',
            description: 'Please capture your GPS location before submitting.',
        });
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
            <FormItem>
              <FormLabel>Issue Category</FormLabel>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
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
                <Input placeholder="e.g., Streetlight near temple is off" {...field} />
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
                <Textarea placeholder="Describe the issue in detail..." {...field} rows={4}/>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormItem>
                <FormLabel>GPS Location</FormLabel>
                <FormControl>
                  <div className="flex items-center gap-2">
                    <Input
                      value={
                        form.getValues('location.latitude') !== 0
                          ? `${form.getValues('location.latitude').toFixed(5)}, ${form.getValues('location.longitude').toFixed(5)}`
                          : 'No location captured'
                      }
                      readOnly
                      className="bg-muted"
                    />
                    <Button type="button" variant="outline" size="icon" onClick={handleGetLocation} disabled={isGettingLocation}>
                      {isGettingLocation ? <Loader2 className="animate-spin" /> : <LocateFixed />}
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
            </FormItem>
            <FormField
            control={form.control}
            name="manualLocationDescription"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Additional Location Details (Optional)</FormLabel>
                    <FormControl>
                        <Input placeholder="e.g., Opposite the banyan tree" {...field} />
                    </FormControl>
                </FormItem>
            )}
            />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormItem>
                <FormLabel>Upload Photo</FormLabel>
                <FormControl>
                    <Button type="button" variant="outline" className="w-full justify-start">
                        <Camera className="mr-2 h-4 w-4" />
                        Add Photo (Optional)
                    </Button>
                </FormControl>
            </FormItem>
            <FormField
            control={form.control}
            name="urgency"
            render={({ field }) => (
                <FormItem>
                <FormLabel>Urgency</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                    <SelectTrigger>
                        <SelectValue placeholder="Select urgency level" />
                    </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                    <SelectItem value="Low">Low</SelectItem>
                    <SelectItem value="Medium">Medium</SelectItem>
                    <SelectItem value="High">High</SelectItem>
                    </SelectContent>
                </Select>
                </FormItem>
            )}
            />
        </div>

        <Button type="submit" className="w-full" disabled={isPending}>
            {isPending ? (
                <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting Issue...
                </>
            ) : (
                'Submit Issue'
            )}
        </Button>
      </form>
    </Form>
  );
}

    