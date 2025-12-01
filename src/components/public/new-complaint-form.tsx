'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Power, Droplets, AlertTriangle, Clock, MessageSquare, Camera } from 'lucide-react';
import { Textarea } from '../ui/textarea';

const complaintCategories = [
    { value: 'No Water Supply', label: 'No Water Supply', icon: Power },
    { value: 'Water Leakage', label: 'Water Leakage', icon: Droplets },
    { value: 'Pipeline Burst', label: 'Pipeline Burst', icon: AlertTriangle },
    { value: 'Low Pressure', label: 'Low Pressure', icon: Droplets },
    { value: 'Contaminated/Muddy Water', label: 'Contaminated/Muddy Water', icon: Droplets },
    { value: 'Pump Not Working', label: 'Pump Not Working', icon: Power },
    { value: 'Overflow from Tank', label: 'Overflow from Tank', icon: Droplets },
    { value: 'Irregular Water Timing', label: 'Irregular Water Timing', icon: Clock },
    { value: 'Other', label: 'Other', icon: MessageSquare },
];


const formSchema = z.object({
  category: z.string().min(1, 'Please select a category.'),
  description: z.string().min(10, 'Please describe the issue in more detail.'),
  location: z.string().min(5, 'Please provide a more detailed location.'),
});

type NewComplaintFormProps = {
    onSubmit: () => void;
}

export function NewComplaintForm({ onSubmit }: NewComplaintFormProps) {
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
        // Simulate API call
        setTimeout(() => {
            onSubmit();
        }, 1000);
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
                  {complaintCategories.map(cat => (
                    <SelectItem key={cat.value} value={cat.value}>
                      <div className="flex items-center gap-2">
                        <cat.icon className="h-4 w-4 text-muted-foreground" />
                        {cat.label}
                      </div>
                    </SelectItem>
                  ))}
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
              <FormLabel>Description of Issue</FormLabel>
              <FormControl>
                <Textarea placeholder="Describe what you see in your own words..." {...field} rows={4}/>
              </FormControl>
              <FormDescription>The more details you provide, the faster we can help.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="location"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Location</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Near the big banyan tree, Hamlet 2" {...field} />
              </FormControl>
              <FormDescription>Please provide a landmark to help us find the location.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormItem>
            <FormLabel>Upload Photo (Optional)</FormLabel>
             <Button type="button" variant="outline" className="w-full">
                <Camera className="mr-2 h-4 w-4"/> Upload Media
            </Button>
            <FormDescription>A photo can help us understand the problem better.</FormDescription>
        </FormItem>
       
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...</> : 'Submit Complaint'}
        </Button>
      </form>
    </Form>
  );
}
