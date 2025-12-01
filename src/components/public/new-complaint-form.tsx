
'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertTriangle, Droplets, Power, Clock, MessageSquare } from 'lucide-react';

const complaintSchema = z.object({
  category: z.string({ required_error: 'Please select a complaint category.' }),
  description: z.string().min(10, 'Please provide a more detailed description.'),
  location: z.string().min(5, 'Please specify the location.'),
});

const complaintCategories = [
    { value: 'No Water Supply', label: 'No Water Supply', icon: Power },
    { value: 'Water Leakage', label: 'Water Leakage', icon: Droplets },
    { value: 'Pipeline Burst', label: 'Pipeline Burst', icon: AlertTriangle },
    { value: 'Low Pressure', label: 'Low Pressure', icon: Droplets },
    { value: 'Contaminated/Muddy Water', label: 'Contaminated Water', icon: Droplets },
    { value: 'Pump Not Working', label: 'Pump Not Working', icon: Power },
    { value: 'Overflow from Tank', label: 'Overflow from Tank', icon: Droplets },
    { value: 'Irregular Water Timing', label: 'Irregular Timing', icon: Clock },
    { value: 'Other', label: 'Other', icon: MessageSquare },
];

interface NewComplaintFormProps {
    onSubmit: () => void;
}

export function NewComplaintForm({ onSubmit }: NewComplaintFormProps) {
    const form = useForm<z.infer<typeof complaintSchema>>({
        resolver: zodResolver(complaintSchema),
        defaultValues: {
            description: '',
            location: '',
        },
    });

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                        <FormItem>
                            <FormLabel>Complaint Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                                <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a category" />
                                    </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                    {complaintCategories.map(cat => {
                                        const Icon = cat.icon;
                                        return (
                                            <SelectItem key={cat.value} value={cat.value}>
                                                <div className="flex items-center gap-2">
                                                    <Icon className="h-4 w-4 text-muted-foreground" />
                                                    <span>{cat.label}</span>
                                                </div>
                                            </SelectItem>
                                        );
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
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Please describe the issue in your own words." {...field} />
                            </FormControl>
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
                                <Input placeholder="e.g., Near school, in front of temple" {...field} />
                            </FormControl>
                             <FormDescription>
                                Your village/ward is automatically filled. Add specific landmarks here.
                            </FormDescription>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <Button type="submit" className="w-full">Submit Complaint</Button>
            </form>
        </Form>
    );
}
