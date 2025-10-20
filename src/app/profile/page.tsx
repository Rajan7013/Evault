'use client';

import { AppLayout } from '@/components/app-layout';
import { UserProfile } from '@/components/user-profile';
import { useUser } from '@/firebase';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function ProfilePage() {
  const user = useUser();
  const router = useRouter();

  // This hook now correctly uses the loading state from useUser
  const { data: userData, loading } = useUser();

  useEffect(() => {
    // If loading is finished and there's no user, redirect to login
    if (!loading && !userData) {
      router.push('/login');
    }
  }, [userData, loading, router]);


  if (loading) {
    return (
        <AppLayout>
            <div className="flex items-center justify-center h-full">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        </AppLayout>
    );
  }

  // If there is a user, render the profile
  if (userData) {
    return (
      <AppLayout>
        <UserProfile />
      </AppLayout>
    );
  }

  // Fallback while redirecting
  return null;
}
