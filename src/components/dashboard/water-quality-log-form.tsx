
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import React, { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Check, ChevronsRight, Loader2, Thermometer, TestTube, FlaskConical, Droplets, Microscope, Wind } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';

const formSchema = z.object({
  location: z.string().min(1, 'Location is required'),
  // Core Parameters
  ph: z.coerce.number().min(0).max(14),
  turbidity: z.coerce.number().min(0),
  totalHardness: z.coerce.number().min(0),
  alkalinity: z.coerce.number().min(0),
  chloride: z.coerce.number().min(0),
  residualChlorine: z.coerce.number().min(0),
  iron: z.coerce.number().min(0),
  nitrate: z.coerce.number().min(0),
  fluoride: z.coerce.number().min(0),
  // Optional Parameters
  tds: z.coerce.number().min(0).optional(),
  arsenic: z.coerce.number().min(0).optional(),
  h2s: z.enum(['positive', 'negative']),
});

export type WaterQualityFormData = z.infer<typeof formSchema>;
type TestStatus = "Safe" | "Warning" | "Unsafe";
type EvaluationResult = {
    status: TestStatus;
    issues: string[];
};

type WaterQualityLogFormProps = {
    onFormSubmit: (data: WaterQualityFormData) => void;
};


export function WaterQualityLogForm({ onFormSubmit }: WaterQualityLogFormProps) {
  const [isPending, startTransition] = React.useTransition();
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const { toast } = useToast();

  const form = useForm<WaterQualityFormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: 'Main Tank Outlet',
      ph: 7.4,
      turbidity: 0.8,
      totalHardness: 180,
      alkalinity: 150,
      chloride: 100,
      residualChlorine: 0.6,
      iron: 0.1,
      nitrate: 10,
      fluoride: 0.8,
      tds: 250,
      arsenic: 0.005,
      h2s: 'negative'
    },
  });

  const standards = {
    ph: { acceptable: (v: number) => v >= 6.5 && v <= 8.5, permissible: (v: number) => true, unit: '' },
    turbidity: { acceptable: (v: number) => v <= 1, permissible: (v: number) => v <= 5, unit: 'NTU' },
    totalHardness: { acceptable: (v: number) => v <= 200, permissible: (v: number) => v <= 600, unit: 'mg/L' },
    alkalinity: { acceptable: (v: number) => v <= 200, permissible: (v: number) => v <= 600, unit: 'mg/L' },
    chloride: { acceptable: (v: number) => v <= 250, permissible: (v: number) => v <= 1000, unit: 'mg/L' },
    residualChlorine: { acceptable: (v: number) => v >= 0.2 && v <= 1.0, permissible: (v: number) => v >= 0.2, unit: 'mg/L' },
    iron: { acceptable: (v: number) => v <= 0.3, permissible: (v: number) => v <= 0.3, unit: 'mg/L' },
    nitrate: { acceptable: (v: number) => v <= 45, permissible: (v: number) => v <= 45, unit: 'mg/L' },
    fluoride: { acceptable: (v: number) => v >= 0.6 && v <= 1.5, permissible: (v: number) => v >= 0.6 && v <= 1.5, unit: 'mg/L' },
    tds: { acceptable: (v: number) => v <= 500, permissible: (v: number) => v <= 2000, unit: 'mg/L' },
    arsenic: { acceptable: (v: number) => v <= 0.01, permissible: (v: number) => v <= 0.01, unit: 'mg/L' },
  };

  const evaluateWaterQuality = (data: WaterQualityFormData): EvaluationResult => {
      let status: TestStatus = "Safe";
      const issues: string[] = [];
      const paramFriendlyNames: Record<keyof typeof standards, string> = {
          ph: "pH", turbidity: "Turbidity", totalHardness: "Total Hardness", alkalinity: "Alkalinity",
          chloride: "Chloride", residualChlorine: "Residual Chlorine", iron: "Iron", nitrate: "Nitrate",
          fluoride: "Fluoride", tds: "TDS", arsenic: "Arsenic"
      };

      if (data.h2s === 'positive') {
          status = "Unsafe";
          issues.push("Bacteriological contamination detected (H2S Vial Test).");
      }

      for (const key in standards) {
          const paramKey = key as keyof typeof standards;
          const value = data[paramKey as keyof WaterQualityFormData];
          if (value === undefined || value === null) continue;

          const { permissible, acceptable } = standards[paramKey];
          const name = paramFriendlyNames[paramKey];

          if (!permissible(value as number)) {
              status = "Unsafe";
              issues.push(`${name} is outside the permissible limit.`);
          } else if (!acceptable(value as number)) {
              if (status !== "Unsafe") status = "Warning";
              issues.push(`${name} is outside the acceptable limit.`);
          }
      }
      return { status, issues };
  };

  function onSubmit(values: WaterQualityFormData) {
    startTransition(() => {
        const evaluation = evaluateWaterQuality(values);
        setResult(evaluation);
        onFormSubmit(values);

        toast({
            title: `Test Logged: Water Quality is ${evaluation.status.toUpperCase()}`,
            description: evaluation.issues.length > 0 ? evaluation.issues[0] : 'All parameters are within safe limits.',
            variant: evaluation.status === 'Unsafe' ? 'destructive' : 'default',
        });
    });
  }
  
  const statusVariant = (status: TestStatus | null): 'default' | 'destructive' | 'secondary' => {
      if(status === 'Unsafe') return 'destructive';
      if(status === 'Warning') return 'default';
      return 'secondary';
  }

  return (
    <>
        <Card>
            <CardHeader>
                <CardTitle>Log Water Quality</CardTitle>
                <CardDescription>Enter results from the JJM Field Test Kit (FTK).</CardDescription>
            </CardHeader>
            <CardContent>
                 <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField control={form.control} name="location" render={({ field }) => ( <FormItem><FormLabel>Test Location</FormLabel><FormControl><Input placeholder="e.g., Main Tank, Public Tap 1" {...field} /></FormControl><FormMessage /></FormItem> )} />
                        
                        <Separator />
                        <h4 className="font-semibold text-sm text-muted-foreground">Core Parameters</h4>
                        
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <FormField control={form.control} name="ph" render={({ field }) => ( <FormItem><FormLabel>pH</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="turbidity" render={({ field }) => ( <FormItem><FormLabel>Turbidity (NTU)</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="totalHardness" render={({ field }) => ( <FormItem><FormLabel>Hardness (mg/L)</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="alkalinity" render={({ field }) => ( <FormItem><FormLabel>Alkalinity (mg/L)</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="chloride" render={({ field }) => ( <FormItem><FormLabel>Chloride (mg/L)</FormLabel><FormControl><Input type="number" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="residualChlorine" render={({ field }) => ( <FormItem><FormLabel>Chlorine (mg/L)</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="iron" render={({ field }) => ( <FormItem><FormLabel>Iron (mg/L)</FormLabel><FormControl><Input type="number" step="0.01" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="nitrate" render={({ field }) => ( <FormItem><FormLabel>Nitrate (mg/L)</FormLabel><FormControl><Input type="number" step="1" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="fluoride" render={({ field }) => ( <FormItem><FormLabel>Fluoride (mg/L)</FormLabel><FormControl><Input type="number" step="0.1" {...field} /></FormControl></FormItem> )} />
                        </div>

                        <Separator />
                        <h4 className="font-semibold text-sm text-muted-foreground">Optional Parameters</h4>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            <FormField control={form.control} name="tds" render={({ field }) => ( <FormItem><FormLabel>TDS (ppm)</FormLabel><FormControl><Input type="number" step="1" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="arsenic" render={({ field }) => ( <FormItem><FormLabel>Arsenic (mg/L)</FormLabel><FormControl><Input type="number" step="0.001" {...field} /></FormControl></FormItem> )} />
                            <FormField control={form.control} name="h2s" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>H₂S Vial Test</FormLabel>
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl><SelectTrigger><SelectValue placeholder="Select result" /></SelectTrigger></FormControl>
                                    <SelectContent>
                                        <SelectItem value="negative">No color change</SelectItem>
                                        <SelectItem value="positive">Vial turned black</SelectItem>
                                    </SelectContent>
                                    </Select>
                                </FormItem>
                            )} />
                        </div>
                        
                        <Button type="submit" className="w-full" disabled={isPending}>
                        {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Evaluating...</> : 'Log & Evaluate Data'}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
        
        {result && (
            <Card className="mt-6 animate-in fade-in">
                <CardHeader>
                    <CardTitle>Test Result</CardTitle>
                    <CardDescription>Evaluation based on BIS 10500:2012 standards.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-center">
                        <Badge variant={statusVariant(result.status)} className="text-lg px-4 py-1 h-auto">{result.status.toUpperCase()}</Badge>
                    </div>
                    {result.issues.length > 0 ? (
                        <div className="space-y-2">
                             <p className="font-semibold text-center">Issues Found:</p>
                             <ul className="list-disc list-inside text-center text-sm text-destructive">
                                {result.issues.map((issue, i) => <li key={i}>{issue}</li>)}
                             </ul>
                        </div>
                    ) : (
                         <p className="text-center text-sm text-green-600 font-medium">All parameters are within safe limits.</p>
                    )}
                </CardContent>
            </Card>
        )}
    </>
  );
}
