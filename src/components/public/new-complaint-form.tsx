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
import { Loader2, LocateFixed, Camera, Upload, Check } from 'lucide-react';
import { Textarea } from '../ui/textarea';
import { publicComplaintCategories, PublicComplaintCategory } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '../ui/card';

const formSchema = z.object({
  category: z.string().min(1, 'Please select a complaint category.'),
  description: z.string().min(10, 'Please describe the issue in at least 10 characters.'),
  manualLocation: z.string().min(3, 'Please provide a landmark or address.'),
  media: z.any().optional(),
});

type NewComplaintFormProps = {
  onSubmit: (data: z.infer<typeof formSchema>) => void;
};

export function NewComplaintForm({ onSubmit }: NewComplaintFormProps) {
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      category: '',
      description: '',
      manualLocation: '',
    },
  });
  
  const selectedCategory = form.watch('category');

  function handleFormSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      toast({
        title: "Submitting complaint...",
        description: "Please wait while we send your report.",
      });
      await new Promise(resolve => setTimeout(resolve, 1500));
      onSubmit(values);
      toast({
        title: "Complaint Submitted!",
        description: "Your complaint has been sent to the Gram Panchayat. You can track its status on the previous page.",
      });
      // Here you would typically redirect or show a success screen
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleFormSubmit)} className="space-y-8">
        
        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-semibold">1. What is the problem?</FormLabel>
              <FormDescription>Select the category that best describes the issue.</FormDescription>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                {publicComplaintCategories.map((cat: PublicComplaintCategory) => (
                  <Card
                    key={cat.value}
                    onClick={() => field.onChange(cat.value)}
                    className={cn(
                      "cursor-pointer hover:border-primary transition-all text-center p-4 flex flex-col items-center justify-center gap-2",
                      field.value === cat.value && "border-primary ring-2 ring-primary"
                    )}
                  >
                    <cat.icon className="h-8 w-8 text-primary" />
                    <span className="text-sm font-medium">{cat.label}</span>
                    {field.value === cat.value && <Check className="h-5 w-5 text-green-500 absolute top-2 right-2"/>}
                  </Card>
                ))}
              </div>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="description"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-base font-semibold">2. Describe the issue</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Tell us more about the problem. For example, 'The pipe has been leaking slowly for two days' or 'The water is brown and smells bad'."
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
              <FormLabel className="text-base font-semibold">3. Where is the problem?</FormLabel>
               <FormDescription>
                  Your village is automatically noted. Please provide a specific landmark.
                </FormDescription>
              <FormControl>
                 <Input placeholder="e.g., Near the school, in front of the temple" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormItem>
            <FormLabel className="text-base font-semibold">4. Add a photo (optional)</FormLabel>
            <FormDescription>
                A photo helps us understand the problem better.
            </FormDescription>
             <Card className="mt-2 p-4 flex flex-col sm:flex-row items-center gap-4 bg-muted/50">
                <Button type="button" variant="outline" className="w-full sm:w-auto">
                    <Camera className="mr-2 h-4 w-4" /> Take Photo
                </Button>
                 <Button type="button" variant="outline" className="w-full sm:w-auto">
                    <Upload className="mr-2 h-4 w-4" /> Upload from Gallery
                </Button>
                <p className="text-xs text-muted-foreground text-center sm:text-left sm:ml-4">
                    This feature is for demonstration purposes. Photo uploads are not functional yet.
                </p>
             </Card>
        </FormItem>

        <Button type="submit" className="w-full h-12 text-lg" disabled={isPending || !form.formState.isValid}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Submitting...
            </>
          ) : (
            'Submit Complaint'
          )}
        </Button>
      </form>
    </Form>
  );
}
