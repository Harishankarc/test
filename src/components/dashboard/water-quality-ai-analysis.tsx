
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import React from 'react';
import { analyzeWaterQualityIssue } from '@/ai/flows/water-quality-issue-analysis';
import type { WaterQualityIssueAnalysisOutput, WaterQualityIssueAnalysisInputSchema } from '@/ai/schemas';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../ui/card';
import { Bot, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  recentAnomalies: z.string().min(10, { message: 'Please describe the anomalies in more detail.' }),
  historicalData: z.string().min(10, { message: 'Please provide some historical context.' }),
  externalFactors: z.string().min(10, { message: 'Please describe relevant external factors.' }),
});

export function WaterQualityAiAnalysis() {
  const [analysisResult, setAnalysisResult] = React.useState<WaterQualityIssueAnalysisOutput | null>(null);
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      recentAnomalies: 'Water at Hamlet 1 tap has a slightly yellow tint and pH has dropped to 6.7. This was noticed today morning.',
      historicalData: 'Normal pH: 7.2-7.6, Turbidity: <1 NTU, Chlorine: 0.5-1.0 ppm, TDS: <300 ppm. No such issues in the last 6 months.',
      externalFactors: 'There was heavy rainfall 2 days ago. Some construction work is happening near the pipeline route to Hamlet 1.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
        setAnalysisResult(null);
        try {
            const result = await analyzeWaterQualityIssue(values);
            setAnalysisResult(result);
        } catch (error) {
            console.error(error);
            toast({
                title: 'Error',
                description: 'Failed to get AI analysis. Please try again.',
                variant: 'destructive',
            });
        }
    });
  }

  return (
    <Card>
        <CardHeader>
            <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5 text-primary" />
                AI-Powered Issue Analysis
            </CardTitle>
            <CardDescription>
                Describe a water quality issue to get potential causes and suggested actions from our AI assistant.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="recentAnomalies"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Recent Anomalies</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="e.g., pH dropped to 6.5, water appears slightly cloudy." {...field} rows={4}/>
                                    </FormControl>
                                    <FormDescription>Describe the specific issue you've observed.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="historicalData"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Historical/Normal Data</FormLabel>
                                    <FormControl>
                                        <Textarea {...field} rows={4}/>
                                    </FormControl>
                                    <FormDescription>Provide normal operating ranges.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="externalFactors"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>External Factors</FormLabel>
                                    <FormControl>
                                        <Textarea {...field} rows={4}/>
                                    </FormControl>
                                    <FormDescription>e.g., rainfall, construction, etc.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={isPending}>
                            {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing...</> : 'Get AI Analysis'}
                        </Button>
                    </form>
                </Form>
                <div>
                {isPending && !analysisResult && (
                    <div className="h-full flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center animate-pulse">
                        <Bot className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-sm font-medium text-muted-foreground">AI is analyzing the data...</p>
                        <p className="text-xs text-muted-foreground">This may take a moment.</p>
                    </div>
                )}
                {analysisResult && (
                    <div className="space-y-4 text-sm h-full overflow-auto rounded-lg border p-4">
                        <div>
                            <h4 className="font-semibold mb-2 text-primary">Potential Causes</h4>
                            <p className="text-muted-foreground whitespace-pre-wrap">{analysisResult.potentialCauses}</p>
                        </div>
                        <div className="border-t my-4"></div>
                        <div>
                            <h4 className="font-semibold mb-2 text-primary">Suggested Actions</h4>
                            <p className="text-muted-foreground whitespace-pre-wrap">{analysisResult.suggestedActions}</p>
                        </div>
                    </div>
                )}
                {!isPending && !analysisResult && (
                     <div className="h-full flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                        <Bot className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-sm font-medium text-muted-foreground">Your analysis results will appear here.</p>
                    </div>
                )}
                </div>
            </div>
        </CardContent>
    </Card>
  );
}
