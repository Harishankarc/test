
'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { setRoleAndRedirect } from '@/lib/auth';
import type { UserRole } from '@/lib/roles';
import React from 'react';
import { Input } from '../ui/input';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const formSchema = z.object({
  username: z.string().min(1, { message: 'Username is required' }),
  password: z.string().min(1, { message: 'Password is required' }),
});

export function LoginForm({ role, translations }: { role: UserRole, translations: any }) {
  const [isPending, startTransition] = React.useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: '',
      password: '',
    },
  });

  // This form submission is now only for setting the role cookie and redirecting.
  // The actual Firebase sign-in happens automatically on the client.
  function onSubmit(values: z.infer<typeof formSchema>) {
    startTransition(async () => {
      try {
        await setRoleAndRedirect(role);
        
        toast({
          title: translations['login_success_title'],
          description: `${translations['login_success_desc']} ${role}.`,
        });

      } catch (error) {
        console.error("Login failed:", error);
        toast({
          title: translations['login_failed_title'],
          description: translations['login_failed_desc'],
          variant: 'destructive',
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{translations['username_label']}</FormLabel>
              <FormControl>
                <Input placeholder={translations['username_placeholder']} {...field} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{translations['password_label']}</FormLabel>
              <FormControl>
                <Input type="password" placeholder={translations['password_placeholder']} {...field} disabled={isPending} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? <><Loader2 className="mr-2" /> {translations['signing_in_button']}</> : translations['sign_in_button']}
        </Button>
      </form>
    </Form>
  );
}
