'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Settings } from 'lucide-react';
import { useFirebase } from '@/firebase';
import { useToast } from '@/hooks/use-toast';
import { doc, setDoc } from 'firebase/firestore';
import { useOperatorProfile, OperatorProfile } from '@/hooks/use-pump-data';
import { Textarea } from '@/components/ui/textarea';

const profileSchema = z.object({
  pumpType: z.string().min(1, { message: "Pump type is required." }),
  dischargeRate: z.coerce.number().positive({ message: "Must be a positive number." }),
  motorHP: z.coerce.number().positive({ message: "Must be a positive number." }),
  tankHeight: z.coerce.number().positive({ message: "Must be a positive number." }),
  tankBaseArea: z.coerce.number().positive({ message: "Must be a positive number." }),
  distributionNetworkDetails: z.string().optional(),
});

export default function OperatorProfilePage() {
    const { user, firestore } = useFirebase();
    const { toast } = useToast();
    const { data: operatorProfile, isLoading } = useOperatorProfile(user?.uid);
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const form = useForm<z.infer<typeof profileSchema>>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            pumpType: '',
            dischargeRate: 0,
            motorHP: 0,
            tankHeight: 0,
            tankBaseArea: 0,
            distributionNetworkDetails: '',
        }
    });

    // Effect to update the form once the operator profile data is loaded from Firestore.
    React.useEffect(() => {
        if (operatorProfile) {
            form.reset({
                pumpType: operatorProfile.pumpType || '',
                dischargeRate: operatorProfile.dischargeRate || 0,
                motorHP: operatorProfile.motorHP || 0,
                tankHeight: operatorProfile.tankHeight || 0,
                tankBaseArea: operatorProfile.tankBaseArea || 0,
                distributionNetworkDetails: operatorProfile.distributionNetworkDetails || '',
            });
        }
    }, [operatorProfile, form]);


     if (isLoading) {
        return (
            <div className="flex items-center justify-center h-full">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }
    
    const onSubmit = async (values: z.infer<typeof profileSchema>) => {
        setIsSubmitting(true);

        // Simulate network delay for a fake save
        await new Promise(resolve => setTimeout(resolve, 1000));

        toast({
            title: 'Profile Updated (Simulated)',
            description: 'Your pump and tank parameters have been saved.',
        });

        setIsSubmitting(false);
    };

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Settings />
                    Operator Infrastructure Profile
                </CardTitle>
                <CardDescription>
                    Set pump and tank parameters. These values are crucial for automatic calculation of water production, energy usage, and tank levels.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                        <FormField
                            control={form.control}
                            name="pumpType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Pump Type</FormLabel>
                                    <FormControl>
                                        <Input placeholder="e.g., Submersible 5HP" {...field} />
                                    </FormControl>
                                    <FormDescription>The model or type of the pump.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="dischargeRate"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Pump Discharge Rate</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormDescription>The rate at which the pump moves water, in Liters per Minute (LPM).</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="motorHP"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Motor Horsepower (HP)</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormDescription>The horsepower of the pump's motor.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FormField
                                control={form.control}
                                name="tankHeight"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Tank Height</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                        <FormDescription>Total height of the main tank, in meters.</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="tankBaseArea"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Tank Base Area</FormLabel>
                                        <FormControl>
                                            <Input type="number" {...field} />
                                        </FormControl>
                                        <FormDescription>Surface area of the tank's base, in sq. meters.</FormDescription>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>
                         <FormField
                            control={form.control}
                            name="distributionNetworkDetails"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Distribution Network Details</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="e.g., 3 main distribution lines, 150 household connections..." {...field} />
                                    </FormControl>
                                    <FormDescription>Briefly describe the distribution network.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="submit" className="w-full" disabled={isSubmitting || isLoading}>
                            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                            Save Profile
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
