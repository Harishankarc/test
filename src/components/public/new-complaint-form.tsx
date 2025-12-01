'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Droplet, Wind, Zap, TrafficCone, ShieldAlert, Clock, HelpCircle, Camera } from 'lucide-react';
import { Textarea } from '../ui/textarea';

const complaintCategories = [
    { value: 'No Water Supply', label: 'No Water Supply', icon: Droplet },
    { value: 'Water Leakage', label: 'Water Leakage', icon: Wind },
    { value: 'Pipeline Burst', label: 'Pipeline Burst', icon: Zap },
    { value: 'Low Pressure', label: 'Low Pressure', icon: TrafficCone },
    { value: 'Contaminated/Muddy Water', label: 'Contaminated/Muddy Water', icon: ShieldAlert },
    { value: 'Pump Not Working', label: 'Pump Not Working', icon: Zap },
    { value: 'Overflow from Tank', label: 'Overflow from Tank', icon: Droplet },
    { value: 'Irregular Water Timing', label: 'Irregular Water Timing', icon: Clock },
    { value: 'Other', label: 'Other', icon: HelpCircle },
];

const formSchema = z.object({
  category: z.string().min(1, 'Please select a category.'),
  description: z.string().min(10, 'Please provide a more detailed description.'),
  location: z.string().min(5, 'Please provide a more detailed location.'),
});

export function NewComplaintForm() {
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: '',
      description: '',
      location: '',
    },
  });

  function handleFormSubmit(values: z.infer<typeof formSchema>) {
    startTransition(() => {
        // Here you would typically send the data to your backend
        console.log(values);
        toast({
            title: 'Complaint Submitted',
            description: `Your complaint about "${values.category}" has been received.`,
        });
        // You would likely redirect or clear the form here
        form.reset();
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Complaint Category</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select the type of issue" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {complaintCategories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                        <SelectItem key={cat.value} value={cat.value}>
                           <div className="flex items-center gap-2">
                                <Icon className="h-4 w-4" />
                                <span>{cat.label}</span>
                           </div>
                        </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Describe the Issue</FormLabel>
              <FormControl>
                <Textarea placeholder="Tell us more about the problem..." {...field} rows={4} />
              </FormControl>
              <FormDescription>Please be as detailed as possible.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location / Landmark</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Near the old school" {...field} />
              </FormControl>
              <FormDescription>Help us find the exact location of the issue.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormItem>
            <FormLabel>Upload Photos/Videos (Optional)</FormLabel>
             <Button type="button" variant="outline" className="w-full">
                <Camera className="mr-2 h-4 w-4"/> Upload Media
            </Button>
            <FormDescription>A picture can help us understand the problem better.</FormDescription>
        </FormItem>

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : 'Submit Complaint'}
        </Button>
      </form>
    </Form>
  );
}
