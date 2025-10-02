'use client';

import React from 'react';
import { prioritizeLeakageRepairs } from '@/ai/flows/prioritize-leakage-repairs';
import type { PrioritizeLeakageRepairsOutput } from '@/ai/schemas';
import { leakageReports } from '@/lib/placeholder-data';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Bot, Loader2 } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';

export function PrioritizeRepairs() {
    const [result, setResult] = React.useState<PrioritizeLeakageRepairsOutput | null>(null);
    const [isPending, startTransition] = React.useTransition();
    const { toast } = useToast();

    const handlePrioritize = () => {
        startTransition(async () => {
            setResult(null);
            try {
                const aiResult = await prioritizeLeakageRepairs({ leakageReports });
                setResult(aiResult);
            } catch (error) {
                console.error(error);
                toast({
                    title: 'Error',
                    description: 'Failed to prioritize repairs. Please try again.',
                    variant: 'destructive',
                });
            }
        });
    }

    const getPriorityVariant = (priority: string): 'destructive' | 'secondary' | 'default' => {
        switch (priority.toLowerCase()) {
            case 'high': return 'destructive';
            case 'medium': return 'default';
            default: return 'secondary';
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Bot className="h-5 w-5 text-primary" />
                    AI-Assisted Repair Prioritization
                </CardTitle>
                <CardDescription>
                    Use AI to prioritize leakage repairs based on impact. The AI will analyze the current open leakage reports.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-start mb-4">
                    <Button onClick={handlePrioritize} disabled={isPending}>
                        {isPending ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Prioritizing...</> : 'Prioritize Open Repairs'}
                    </Button>
                </div>

                {isPending && (
                     <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center animate-pulse">
                        <Bot className="h-12 w-12 text-muted-foreground" />
                        <p className="mt-4 text-sm font-medium text-muted-foreground">AI is analyzing reports...</p>
                    </div>
                )}
                
                {result && result.prioritizedRepairs.length > 0 && (
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Location</TableHead>
                                <TableHead>Priority</TableHead>
                                <TableHead>Rationale</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {result.prioritizedRepairs.map((item, index) => (
                                <TableRow key={index}>
                                    <TableCell className="font-medium">{item.location}</TableCell>
                                    <TableCell>
                                        <Badge variant={getPriorityVariant(item.priority)}>{item.priority}</Badge>
                                    </TableCell>
                                    <TableCell>{item.rationale}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                )}

                {!isPending && !result && (
                     <div className="h-48 flex flex-col items-center justify-center rounded-lg border border-dashed p-8 text-center">
                        <p className="text-sm text-muted-foreground">Click the button to generate a prioritized repair list.</p>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
