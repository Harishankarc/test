
'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Power, Droplets, AlertTriangle, Clock, MessageSquare, Camera } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const complaintSchema = z.object({
  category: z.string().min(1, { message: "Please select a complaint category." }),
  description: z.string().min(10, { message: "Please provide a more detailed description." }),
  location: z.string().min(5, { message: "Please provide a specific location or landmark." }),
});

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

export function NewComplaintForm({ onSubmit }: { onSubmit: () => void }) {
    const { toast } = useToast();
    const form = useForm<z.infer<typeof complaintSchema>>({
        resolver: zodResolver(complaintSchema),
        defaultValues: {
            category: '',
            description: '',
            location: '',
        }
    });

    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const handleFormSubmit = (values: z.infer<typeof complaintSchema>) => {
        setIsSubmitting(true);
        console.log("Submitting complaint:", values);
        setTimeout(() => {
            onSubmit();
            setIsSubmitting(false);
        }, 1000);
    };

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
                                    {complaintCategories.map(({ value, label, icon: Icon }) => (
                                        <SelectItem key={value} value={value}>
                                            <div className="flex items-center gap-2">
                                                <Icon className="h-4 w-4" />
                                                <span>{label}</span>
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
                            <FormLabel>Describe the Issue</FormLabel>
                            <FormControl>
                                <Textarea placeholder="Please provide as much detail as possible..." {...field} />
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
                            <FormLabel>Location / Landmark</FormLabel>
                            <FormControl>
                                <Input placeholder="e.g., Near the bus stop, in front of the temple" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />

                <FormItem>
                    <FormLabel>Upload Photo (Optional)</FormLabel>
                    <Button type="button" variant="outline" className="w-full">
                        <Camera className="mr-2 h-4 w-4" />
                        Take or Upload Photo
                    </Button>
                </FormItem>

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
                </Button>
            </form>
        </Form>
    );
}
