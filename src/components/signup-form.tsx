
'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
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
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { useAuth, useFirestore, useUser } from '@/firebase';
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Check, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

const formSchema = z.object({
  firstName: z.string().min(1, 'First name is required.'),
  lastName: z.string().min(1, 'Last name is required.'),
  email: z.string().email('Invalid email address.'),
  password: z.string()
    .min(8, 'Password must be at least 8 characters.')
    .refine(password => /[a-z]/.test(password), { message: 'Password must contain at least one lowercase letter.'})
    .refine(password => /[A-Z]/.test(password), { message: 'Password must contain at least one uppercase letter.'})
    .refine(password => /[0-9]/.test(password), { message: 'Password must contain at least one number.'})
    .refine(password => /[^a-zA-Z0-9]/.test(password), { message: 'Password must contain at least one special character.'}),
});

type PasswordStrength = {
  score: number;
  checks: {
    length: boolean;
    lowercase: boolean;
    uppercase: boolean;
    number: boolean;
    specialChar: boolean;
  };
};

export function SignupForm() {
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const firestore = useFirestore();
  const { data: user, loading: userLoading } = useUser();
  const router = useRouter();
  const { toast } = useToast();
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({
    score: 0,
    checks: {
      length: false,
      lowercase: false,
      uppercase: false,
      number: false,
      specialChar: false,
    },
  });

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
    },
    mode: 'onChange',
  });

  const password = form.watch('password');
  
  useEffect(() => {
    if (!userLoading && user) {
      router.push('/');
    }
  }, [user, userLoading, router]);

  useEffect(() => {
    let score = 0;
    const checks = {
      length: password.length >= 8,
      lowercase: /[a-z]/.test(password),
      uppercase: /[A-Z]/.test(password),
      number: /[0-9]/.test(password),
      specialChar: /[^a-zA-Z0-9]/.test(password),
    };
    
    if (checks.length) score++;
    if (checks.lowercase) score++;
    if (checks.uppercase) score++;
    if (checks.number) score++;
    if (checks.specialChar) score++;
    
    setPasswordStrength({ score, checks });
  }, [password]);

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!auth || !firestore) return;
    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        values.email,
        values.password
      );

      const user = userCredential.user;
      const fullName = `${values.firstName} ${values.lastName}`;
      
      const photoURL = `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(fullName)}`;

      await updateProfile(user, {
        displayName: fullName,
        photoURL: photoURL
      });

      await setDoc(doc(firestore, 'users', user.uid), {
        uid: user.uid,
        displayName: fullName,
        email: user.email,
        createdAt: new Date(),
        photoURL: photoURL,
      });

      toast({
        title: 'Account Created',
        description: "You're now logged in.",
      });
      // No longer redirecting here, the useEffect will handle it.
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Sign Up Failed',
        description: error.message,
      });
    } finally {
      setIsLoading(false);
    }
  }

  const strengthColor = () => {
    switch (passwordStrength.score) {
      case 1:
      case 2:
        return 'bg-red-500';
      case 3:
        return 'bg-yellow-500';
      case 4:
      case 5:
        return 'bg-green-500';
      default:
        return 'bg-secondary';
    }
  };
  
  const StrengthCheck = ({ text, checked }: { text: string; checked: boolean }) => (
    <div className={cn("flex items-center text-xs", checked ? "text-green-500" : "text-muted-foreground")}>
      {checked ? <Check className="h-4 w-4 mr-1" /> : <X className="h-4 w-4 mr-1" />}
      {text}
    </div>
  );

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-xl">Sign Up</CardTitle>
        <CardDescription>
          Enter your information to create an account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="firstName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First name</FormLabel>
                    <FormControl>
                      <Input placeholder="Max" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="lastName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last name</FormLabel>
                    <FormControl>
                      <Input placeholder="Robinson" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="m@example.com" {...field} />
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
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {password.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">Strength:</span>
                  <Progress value={passwordStrength.score * 20} className={cn("h-2", strengthColor())} />
                </div>
                <div className="grid grid-cols-2 gap-1 mt-2">
                    <StrengthCheck text="At least 8 characters" checked={passwordStrength.checks.length} />
                    <StrengthCheck text="One lowercase letter" checked={passwordStrength.checks.lowercase} />
                    <StrengthCheck text="One uppercase letter" checked={passwordStrength.checks.uppercase} />
                    <StrengthCheck text="One number" checked={passwordStrength.checks.number} />
                    <StrengthCheck text="One special character" checked={passwordStrength.checks.specialChar} />
                </div>
              </div>
            )}
            
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Create an account
            </Button>
          </form>
        </Form>
        <div className="mt-4 text-center text-sm">
          Already have an account?{' '}
          <Link href="/login" className="underline">
            Log in
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
