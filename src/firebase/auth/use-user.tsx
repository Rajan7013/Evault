'use client';

import { useEffect, useState } from 'react';
import { type User, onAuthStateChanged } from 'firebase/auth';
import { useAuth } from '../provider';

interface UseUserHook {
    data: User | null;
    loading: boolean;
}

/**
 * A hook to get the current user, with a loading state.
 * @returns An object with the current user and a loading boolean.
 */
export function useUser(): UseUserHook {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth) {
      setLoading(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [auth]);

  return { data: user, loading };
}
