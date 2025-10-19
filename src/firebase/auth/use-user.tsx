
'use client';

import { useEffect, useState } from 'react';
import { type User, onAuthStateChanged } from 'firebase/auth';
import { useAuth } from '../provider';

/**
 * A hook to get the current user.
 * @returns The current user, or null if not logged in.
 */
export function useUser() {
  const auth = useAuth();
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!auth) {
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
    });

    return () => unsubscribe();
  }, [auth]);

  return user;
}
