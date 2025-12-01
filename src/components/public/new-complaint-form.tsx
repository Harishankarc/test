'use client';

import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormDescription,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  AlertTriangle,
  Droplet,
  PowerOff,
  Gauge,
  Clock,
  Camera,
  MapPin,
  Trash2,
  Loader2,
  Send,
  Pipeline,
  Waves,
} from 'lucide-react';
import { publicComplaintCategories, PublicComplaintCategory } from '@/lib/placeholder-data';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { useRouter } from 'next/navigation';

const complaintSchema = z.object({
  category: z.string().min(1, 'Please select a complaint category.'),
  description: z.string().min(10, 'Please provide a more detailed description.'),
  location: z.object({
    auto: z.string().optional(),
    manual: z.string().min(5, 'Please specify a landmark for the location.'),
  }),
  media: z.array(z.string()).optional(),
});

type NewComplaintFormProps = {
  onSubmit: (data: z.infer<typeof complaintSchema>) => void;
};

export function NewComplaintForm({ onSubmit }: NewComplaintFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [imagePreviews, setImagePreviews] = React.useState<string[]>([]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof complaintSchema>>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      category: '',
      description: '',
      location: {
        auto: 'Kothapatnam, Prakasam', // This would be fetched from user profile in a real app
        manual: '',
      },
      media: [],
    },
  });

  const getCategoryIcon = (value: string) => {
    const category = publicComplaintCategories.find((c) => c.value === value);
    return category ? <category.icon className="mr-2 h-5 w-5 text-muted-foreground" /> : null;
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length + imagePreviews.length > 3) {
      toast({
        variant: 'destructive',
        title: 'Maximum 3 images allowed.',
      });
      return;
    }
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setImagePreviews((prev) => [...prev, ...newPreviews]);
  };
  
  const removeImage = (index: number) => {
      setImagePreviews(prev => prev.filter((_, i) => i !== index));
  }

  const handleFormSubmit = (values: z.infer<typeof complaintSchema>) => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
        onSubmit({ ...values, media: imagePreviews });
        toast({
            title: "Complaint Submitted!",
            description: "Your complaint has been sent for approval.",
        });
        router.push('/public/complaints');
        setIsSubmitting(false);
    }, 1500);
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
              <Select onValueChange={field.onChange} value={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select the type of issue..." />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {publicComplaintCategories.map((cat) => (
                    <SelectItem key={cat.value} value={cat.value}>
                      <div className="flex items-center">
                        <cat.icon className="mr-2 h-5 w-5" />
                        <span>{cat.label}</span>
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
                <Textarea
                  placeholder="Tell us more about the problem..."
                  rows={4}
                  maxLength={500}
                  {...field}
                />
              </FormControl>
              <FormDescription className="flex justify-between">
                <span>Provide as much detail as possible.</span>
                <span>{field.value.length} / 500</span>
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="space-y-2">
            <FormLabel>Location</FormLabel>
            <FormField
            control={form.control}
            name="location.auto"
            render={({ field }) => (
                <FormItem className="flex-1">
                    <FormControl>
                        <Input {...field} disabled />
                    </FormControl>
                </FormItem>
            )}
            />
            <FormField
            control={form.control}
            name="location.manual"
            render={({ field }) => (
                <FormItem>
                    <FormControl>
                        <Input placeholder="Add a landmark (e.g., near school, behind bus stop)" {...field} />
                    </FormControl>
                    <FormMessage />
                </FormItem>
            )}
            />
        </div>
        
        <div className="space-y-2">
            <FormLabel>Upload Photo/Video</FormLabel>
            <Input type="file" accept="image/*,video/*" multiple onChange={handleFileChange} className="hidden" ref={fileInputRef} />
            <Button type="button" variant="outline" className="w-full" onClick={() => fileInputRef.current?.click()}>
                <Camera className="mr-2 h-4 w-4" /> Select from Gallery or Take Photo
            </Button>
            {imagePreviews.length > 0 && (
                <div className="grid grid-cols-3 gap-2 mt-2">
                    {imagePreviews.map((src, index) => (
                        <div key={index} className="relative group">
                            <Image src={src} alt={`preview ${index}`} width={100} height={100} className="rounded-md object-cover w-full aspect-square" />
                            <Button type="button" variant="destructive" size="icon" className="absolute top-1 right-1 h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeImage(index)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </div>
                    ))}
                </div>
            )}
        </div>

        {form.formState.isValid && (
            <Card className="bg-muted/50">
                <CardHeader><CardTitle className="text-base">Confirm Complaint</CardTitle></CardHeader>
                <CardContent className="text-sm space-y-2">
                    <p><strong>Category:</strong> {form.watch('category')}</p>
                    <p><strong>Description:</strong> {form.watch('description')}</p>
                    <p><strong>Location:</strong> {form.watch('location.auto')}, {form.watch('location.manual')}</p>
                    <p><strong>Media:</strong> {imagePreviews.length} file(s) attached</p>
                </CardContent>
            </Card>
        )}

        <Button type="submit" className="w-full" disabled={!form.formState.isValid || isSubmitting}>
          {isSubmitting ? (
            <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Submitting...</>
          ) : (
            <><Send className="mr-2 h-4 w-4" />Submit Complaint</>
          )}
        </Button>
      </form>
    </Form>
  );
}
