
'use client';

import React, { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Upload } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { User } from 'firebase/auth';
import { updateUserProfile } from '@/lib/auth';
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const formSchema = z.object({
  displayName: z.string().min(2, 'Name must be at least 2 characters.'),
  photoURL: z.string().optional().or(z.literal('')),
});

interface ProfileEditFormProps {
    currentUser: User;
}

export function ProfileEditForm({ currentUser }: ProfileEditFormProps) {
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();
  const [imagePreview, setImagePreview] = useState<string | null>(currentUser.photoURL);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      displayName: currentUser.displayName || '',
      photoURL: currentUser.photoURL || '',
    },
  });

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        form.setValue('photoURL', result);
      };
      reader.readAsDataURL(file);
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      const result = await updateUserProfile(currentUser.uid, values);
      if (result.success) {
        toast({
            title: 'Profile Updated',
            description: 'Your profile has been successfully updated.',
        });
        // Note: A page reload might be needed to see the header avatar update
        // due to server-side caching of user data.
        window.location.reload();
      } else {
        toast({
            variant: 'destructive',
            title: 'Update Failed',
            description: result.error || 'An unknown error occurred.',
        });
      }
    });
  }

  const userInitial = currentUser.displayName ? currentUser.displayName.charAt(0).toUpperCase() : currentUser.email ? currentUser.email.charAt(0).toUpperCase() : 'U';

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 max-w-md">
        <FormField
            control={form.control}
            name="photoURL"
            render={({ field }) => (
                <FormItem>
                    <FormLabel>Profile Picture</FormLabel>
                    <div className="flex items-center gap-4">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={imagePreview || undefined} alt="Profile preview" />
                            <AvatarFallback className="text-2xl">{userInitial}</AvatarFallback>
                        </Avatar>
                        <Input
                            type="file"
                            ref={fileInputRef}
                            onChange={handleImageChange}
                            accept="image/*"
                            className="hidden"
                        />
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => fileInputRef.current?.click()}
                            disabled={isPending}
                        >
                            <Upload className="mr-2 h-4 w-4" />
                            Upload Photo
                        </Button>
                    </div>
                    <FormMessage />
                </FormItem>
            )}
        />
        <FormField
          control={form.control}
          name="displayName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Display Name</FormLabel>
              <FormControl>
                <Input 
                    placeholder="Your Name" 
                    {...field} 
                    disabled={isPending} 
                    defaultValue={currentUser.displayName || ''}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Save Changes
        </Button>
      </form>
    </Form>
  );
}
