
'use client';

import { useEffect, useState, useMemo } from 'react';
import {
  type Query,
  onSnapshot,
  type DocumentData,
  type QuerySnapshot,
  type FirestoreError,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

interface UseCollectionReturn<T> {
    data: (T & { id: string })[] | null;
    loading: boolean;
    error: FirestoreError | null;
}

/**
 * A hook to get a Firestore collection in real-time.
 * @param query The collection query. Can be null.
 * @returns The collection data, loading state, and error.
 */
export function useCollection<T extends DocumentData>(query: Query<T> | null): UseCollectionReturn<T> {
  const [data, setData] = useState<(T & { id: string })[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  useEffect(() => {
    if (!query) {
      setData(null);
      setLoading(false);
      return;
    }
    
    setLoading(true);

    const unsubscribe = onSnapshot(query, 
      (snapshot: QuerySnapshot<T>) => {
        const docs = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
        setData(docs);
        setLoading(false);
        setError(null);
      },
      (err: FirestoreError) => {
        if (err.code === 'permission-denied') {
            errorEmitter.emit('permission-error', new FirestorePermissionError({
                path: query.path,
                operation: 'list',
            }));
        }
        console.error("useCollection error:", err);
        setError(err);
        setData(null);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  // We stringify the query object to use it as a dependency.
  // This is a common pattern but can be inefficient for very complex queries.
  // For this app's scope, it's a reasonable trade-off.
  }, [JSON.stringify(query)]);

  return { data, loading, error };
}
