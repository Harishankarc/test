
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

const profileSchema = z.object({
  dischargeRate: z.coerce.number().positive({ message: "Must be a positive number." }),
  motorHP: z.coerce.number().positive({ message: "Must be a positive number." }),
  plannedRunHours: z.coerce.number().min(0, { message: "Cannot be negative." }),
});

export default function OperatorProfilePage() {
    const { user, firestore } = useFirebase();
    const { toast } = useToast();
    const { data: operatorProfile, isLoading } = useOperatorProfile(user?.uid);
    const [isSubmitting, setIsSubmitting] = React.useState(false);

    const form = useForm<z.infer<typeof profileSchema>>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            dischargeRate: 0,
            motorHP: 0,
            plannedRunHours: 0,
        }
    });

    // Effect to update the form once the operator profile data is loaded from Firestore.
    React.useEffect(() => {
        if (operatorProfile) {
            form.reset({
                dischargeRate: operatorProfile.dischargeRate || 0,
                motorHP: operatorProfile.motorHP || 0,
                plannedRunHours: operatorProfile.plannedRunHours || 0,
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
        if (!user || !firestore) {
            toast({ variant: 'destructive', title: 'Error', description: 'User or database not available.' });
            return;
        }

        setIsSubmitting(true);
        try {
            const profileRef = doc(firestore, 'operatorProfiles', user.uid);
            const profileData: OperatorProfile = {
                uid: user.uid,
                name: user.displayName || user.email || 'Unnamed Operator',
                ...values,
            };
            await setDoc(profileRef, profileData, { merge: true });
            toast({
                title: 'Profile Updated',
                description: 'Your pump parameters have been saved.',
            });
        } catch (error) {
            console.error("Error updating profile:", error);
            toast({ variant: 'destructive', title: 'Update Failed', description: 'Could not save your profile.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Settings />
                    Operator Pump Profile
                </CardTitle>
                <CardDescription>
                    Set the parameters for your pump. These values are crucial for automatic calculation of water production and energy usage.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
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
                        <FormField
                            control={form.control}
                            name="plannedRunHours"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Daily Planned Run Hours</FormLabel>
                                    <FormControl>
                                        <Input type="number" {...field} />
                                    </FormControl>
                                    <FormDescription>The target number of hours the pump should run each day.</FormDescription>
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
