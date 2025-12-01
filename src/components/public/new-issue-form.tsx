
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import React,
{
    useState,
    useEffect
}
from 'react';
import { useToast } from '@/hooks/use-toast';
import {
    Loader2,
    LocateFixed,
    Camera,
    Upload,
    Lightbulb,
    Trash2,
    Road,
    AlertTriangle,
    Droplets,
    PowerOff as PowerOffIcon,
    Waves,
    Power as PowerIcon,
    MessageSquare
}
from 'lucide-react';
import { Textarea } from '../ui/textarea';
import type { PublicIssue } from '@/lib/placeholder-data';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Card } from '../ui/card';
import { Label } from '@/components/ui/label';

const issueCategories = {
    'Leakage': AlertTriangle,
    'Pipe Burst': Waves,
    'Water Quality': Droplets,
    'Pump Noise': PowerIcon,
    'No Water Supply': PowerOffIcon,
    'Streetlight Out': Lightbulb,
    'Garbage Overflow': Trash2,
    'Blocked Drain': Waves,
    'Road Damage': Road,
    'Other': MessageSquare
};
type IssueCategory = keyof typeof issueCategories;

const formSchema = z.object({
    category: z.string().min(1, 'Please select a category.'),
    title: z.string().min(5, 'Title must be at least 5 characters.'),
    description: z.string().min(10, 'Please provide a more detailed description.'),
    urgency: z.enum(['Low', 'Medium', 'High']),
    location: z.object({
        latitude: z.number(),
        longitude: z.number(),
    }),
    manualLocation: z.string().optional(),
    mediaUrls: z.array(z.string()).optional(),
});


type NewIssueFormProps = {
    onSubmit: (data: Omit < PublicIssue, 'id' | 'submittedAt' | 'status' | 'userId' > ) => void;
};

export function NewIssueForm({
    onSubmit
}: NewIssueFormProps) {
    const [isGettingLocation, setIsGettingLocation] = useState(false);
    const {
        toast
    } = useToast();

    const form = useForm < z.infer < typeof formSchema >> ({
        resolver: zodResolver(formSchema),
        defaultValues: {
            category: '',
            title: '',
            description: '',
            urgency: 'Medium',
            location: {
                latitude: 0,
                longitude: 0
            },
            manualLocation: '',
            mediaUrls: [],
        },
    });

    useEffect(() => {
        handleGetLocation();
    }, []);

    const handleGetLocation = () => {
        setIsGettingLocation(true);
        if (!navigator.geolocation) {
            toast({
                variant: 'destructive',
                title: 'Geolocation is not supported by your browser.'
            });
            setIsGettingLocation(false);
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                form.setValue('location', {
                    latitude: position.coords.latitude,
                    longitude: position.coords.longitude
                });
                toast({
                    title: 'Location captured successfully.'
                });
                setIsGettingLocation(false);
            },
            () => {
                toast({
                    variant: 'destructive',
                    title: 'Unable to retrieve your location.'
                });
                setIsGettingLocation(false);
            }
        );
    };

    function handleFormSubmit(values: z.infer < typeof formSchema > ) {
        if (values.location.latitude === 0) {
            toast({
                variant: 'destructive',
                title: 'Location not captured.',
                description: 'Please capture your location before submitting.'
            });
            return;
        }
        onSubmit(values);
    }

    return ( <
        Form { ...form
        } >
        <
        form onSubmit = {
            form.handleSubmit(handleFormSubmit)
        }
        className = "space-y-6" >
        <
        FormField control = {
            form.control
        }
        name = "category"
        render = {
            ({
                field
            }) => ( <
                FormItem className = "space-y-3" >
                <
                FormLabel > Select Issue Category < /FormLabel> <
                FormControl >
                <
                RadioGroup onValueChange = {
                    field.onChange
                }
                defaultValue = {
                    field.value
                }
                className = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4" > {
                    Object.entries(issueCategories).map(([name, Icon]) => ( <
                        FormItem key = {
                            name
                        }
                        className = "flex items-center space-x-3 space-y-0" >
                        <
                        FormControl >
                        <
                        RadioGroupItem value = {
                            name
                        }
                        className = "sr-only" / >
                        <
                        /FormControl> <
                        Label >
                        <
                        Card className = {
                            cn("cursor-pointer p-4 text-center space-y-2 hover:border-primary transition-colors", field.value === name && "border-primary bg-primary/10")
                        } >
                        <
                        Icon className = "h-8 w-8 mx-auto text-primary" / >
                        <
                        span className = "text-sm font-medium" > {
                            name
                        } < /span> <
                        /Card> <
                        /Label> <
                        /FormItem>
                    ))
                } <
                /RadioGroup> <
                /FormControl> <
                FormMessage / >
                <
                /FormItem>
            )
        }
        /> <
        FormField control = {
            form.control
        }
        name = "title"
        render = {
            ({
                field
            }) => ( <
                FormItem >
                <
                FormLabel > Issue Title < /FormLabel> <
                FormControl >
                <
                Input placeholder = "e.g., Streetlight not working" { ...field
                }
                /> <
                /FormControl> <
                FormMessage / >
                <
                /FormItem>
            )
        }
        /> <
        FormField control = {
            form.control
        }
        name = "description"
        render = {
            ({
                field
            }) => ( <
                FormItem >
                <
                FormLabel > Description < /FormLabel> <
                FormControl >
                <
                Textarea placeholder = "Describe the issue in detail..." { ...field
                }
                rows = {
                    4
                }
                /> <
                /FormControl> <
                FormMessage / >
                <
                /FormItem>
            )
        }
        />

        <
        div className = "grid grid-cols-1 md:grid-cols-2 gap-6" >
        <
        FormField control = {
            form.control
        }
        name = "manualLocation"
        render = {
            ({
                field
            }) => ( <
                FormItem >
                <
                FormLabel > Landmark / Manual Location < /FormLabel> <
                FormControl >
                <
                Input placeholder = "e.g., Near the banyan tree" { ...field
                }
                /> <
                /FormControl> <
                FormDescription > Provide a nearby landmark
                for reference. < /FormDescription> <
                FormMessage / >
                <
                /FormItem>
            )
        }
        /> <
        FormItem >
        <
        FormLabel > GPS Location < /FormLabel> <
        div className = "flex items-center gap-2" >
        <
        Input value = {
            form.getValues('location.latitude') !== 0 ?
            `${form.getValues('location.latitude').toFixed(5)}, ${form.getValues('location.longitude').toFixed(5)}` :
            'No location captured'
        }
        readOnly className = "bg-muted" /
        >
        <
        Button type = "button"
        variant = "outline"
        size = "icon"
        onClick = {
            handleGetLocation
        }
        disabled = {
            isGettingLocation
        } > {
            isGettingLocation ? < Loader2 className = "animate-spin" / > : < LocateFixed / >
        } <
        /Button> <
        /div> <
        FormDescription > GPS will be captured automatically. < /FormDescription> <
        /FormItem> <
        /div>

        <
        FormItem >
        <
        FormLabel > Upload Photos < /FormLabel> <
        div className = "flex items-center gap-4" >
        <
        Button type = "button"
        variant = "outline"
        className = "w-full" >
        <
        Camera className = "mr-2 h-4 w-4" / >
        Take Photo <
        /Button> <
        Button type = "button"
        variant = "outline"
        className = "w-full" >
        <
        Upload className = "mr-2 h-4 w-4" / >
        Upload from Gallery <
        /Button> <
        /div> <
        FormDescription > This feature is
        for demonstration purposes. < /FormDescription> <
        /FormItem>

        <
        FormField control = {
            form.control
        }
        name = "urgency"
        render = {
            ({
                field
            }) => ( <
                FormItem >
                <
                FormLabel > Urgency Level < /FormLabel> <
                Select onValueChange = {
                    field.onChange
                }
                defaultValue = {
                    field.value
                } >
                <
                FormControl >
                <
                SelectTrigger >
                <
                SelectValue placeholder = "Select urgency level" / >
                <
                /SelectTrigger> <
                /FormControl> <
                SelectContent >
                <
                SelectItem value = "Low" > Low < /SelectItem> <
                SelectItem value = "Medium" > Medium < /SelectItem> <
                SelectItem value = "High" > High < /SelectItem> <
                /SelectContent> <
                /Select> <
                FormMessage / >
                <
                /FormItem>
            )
        }
        />

        <
        Button type = "submit"
        className = "w-full"
        size = "lg" >
        Submit Issue <
        /Button> <
        /form> <
        /Form>
    );
}

    