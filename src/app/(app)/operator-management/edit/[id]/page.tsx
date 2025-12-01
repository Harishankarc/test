'use client';

import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { operatorData } from '@/lib/operator-data';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  contactNumber: z.string().regex(/^\+?[1-9]\d{1,14}$/, { message: 'Please enter a valid phone number.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }).optional().or(z.literal('')),
  assignedVillage: z.string().min(1, { message: 'Please select a village.' }),
  role: z.enum(['Pump Operator', 'Field Technician', 'VWSC Member']),
  status: z.enum(['Active', 'Inactive']),
});

export default function OperatorEditPage() {
    const router = useRouter();
    const params = useParams();
    const { toast } = useToast();
    const id = params.id as string;
    const isNew = id === 'new';

    const existingOperator = isNew ? null : operatorData.find(op => op.id === id);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: existingOperator?.name || '',
            contactNumber: existingOperator?.contactNumber || '',
            email: existingOperator?.email || '',
            assignedVillage: existingOperator?.assignedVillage || '',
            role: existingOperator?.role || 'Field Technician',
            status: existingOperator?.status || 'Active',
        },
    });

    function onSubmit(values: z.infer<typeof formSchema>) {
        // Simulate a form submission
        toast({
            title: isNew ? 'Operator Created' : 'Operator Updated',
            description: `${values.name} has been successfully saved.`,
        });
        router.push('/operator-management');
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>{isNew ? 'Add New Operator' : 'Edit Operator Details'}</CardTitle>
                <CardDescription>
                    {isNew ? 'Fill in the form to add a new operator.' : `Editing details for ${existingOperator?.name}.`}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-2xl">
                        <FormField
                            control={form.control}
                            name="name"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Operator Name</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Enter operator's full name" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="contactNumber"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contact Number</FormLabel>
                                    <FormControl>
                                        <Input placeholder="+91 12345 67890" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email (Optional)</FormLabel>
                                    <FormControl>
                                        <Input placeholder="operator@example.com" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="role"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Work Role</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select operator's role" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Pump Operator">Pump Operator</SelectItem>
                                        <SelectItem value="Field Technician">Field Technician</SelectItem>
                                        <SelectItem value="VWSC Member">VWSC Member</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="assignedVillage"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Assigned Village</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a village" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Lepakshi">Lepakshi</SelectItem>
                                        <SelectItem value="Kothapatnam">Kothapatnam</SelectItem>
                                        <SelectItem value="Chettipalayam">Chettipalayam</SelectItem>
                                        <SelectItem value="Melur">Melur</SelectItem>
                                        <SelectItem value="Kunuthuru">Kunuthuru</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="status"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Status</FormLabel>
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Set operator status" />
                                    </SelectTrigger>
                                    </FormControl>
                                    <SelectContent>
                                        <SelectItem value="Active">Active</SelectItem>
                                        <SelectItem value="Inactive">Inactive</SelectItem>
                                    </SelectContent>
                                </Select>
                                <FormMessage />
                                </FormItem>
                            )}
                        />
                        
                         <div className="flex gap-2">
                            <Button type="submit">Save Changes</Button>
                            <Button variant="outline" onClick={() => router.back()}>Cancel</Button>
                        </div>
                    </form>
                </Form>
            </CardContent>
        </Card>
    );
}
