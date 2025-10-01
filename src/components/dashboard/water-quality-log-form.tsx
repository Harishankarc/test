'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import React from 'react';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  location: z.string().min(1, 'Location is required'),
  ph: z.coerce.number().min(0).max(14),
  turbidity: z.coerce.number().min(0),
  chlorine: z.coerce.number().min(0),
  tds: z.coerce.number().min(0),
});

export function WaterQualityLogForm() {
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: 'Main Tank Outlet',
      ph: 7.4,
      turbidity: 0.8,
      chlorine: 0.6,
      tds: 250,
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(() => {
        // Simulate API call
        console.log(values);
        toast({
            title: 'Success',
            description: 'Water quality data logged successfully.',
        });
        // Here you would typically call a server action to save the data
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField control={form.control} name="location" render={({ field }) => ( <FormItem><FormLabel>Test Location</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem> )} />
        <div className="grid grid-cols-2 gap-4">
            <FormField control={form.control} name="ph" render={({ field }) => ( <FormItem><FormLabel>pH</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <FormField control={form.control} name="turbidity" render={({ field }) => ( <FormItem><FormLabel>Turbidity (NTU)</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <FormField control={form.control} name="chlorine" render={({ field }) => ( <FormItem><FormLabel>Chlorine (ppm)</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl><FormMessage /></FormItem> )} />
            <FormField control={form.control} name="tds" render={({ field }) => ( <FormItem><FormLabel>TDS (ppm)</FormLabel><FormControl><Input type="number" step="1" {...field} /></FormControl><FormMessage /></FormItem> )} />
        </div>
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Logging...</> : 'Log Data'}
        </Button>
      </form>
    </Form>
  );
}
