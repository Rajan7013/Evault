
'use client';

import { useEffect, useState } from 'react';
import {
  type DocumentReference,
  onSnapshot,
  type DocumentData,
  type DocumentSnapshot,
  type FirestoreError,
} from 'firebase/firestore';
import { errorEmitter } from '../error-emitter';
import { FirestorePermissionError } from '../errors';

interface UseDocReturn<T> {
    data: DocumentSnapshot<T> | null;
    loading: boolean;
    error: FirestoreError | null;
}

/**
 * A hook to get a Firestore document in real-time.
 * @param ref The document reference. Can be null.
 * @returns The document snapshot, loading state, and error.
 */
export function useDoc<T extends DocumentData>(ref: DocumentReference<T> | null): UseDocReturn<T> {
  const [data, setData] = useState<DocumentSnapshot<T> | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<FirestoreError | null>(null);

  useEffect(() => {
    if (!ref) {
      setData(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = onSnapshot(ref, 
        (doc: DocumentSnapshot<T>) => {
            setData(doc);
            setLoading(false);
            setError(null);
        },
        (err: FirestoreError) => {
            if (err.code === 'permission-denied') {
                errorEmitter.emit('permission-error', new FirestorePermissionError({
                    path: ref.path,
                    operation: 'get',
                }));
            }
            console.error("useDoc error: ", err);
            setError(err);
            setData(null);
            setLoading(false);
        }
    );

    return () => unsubscribe();
  }, [ref]);

  return { data, loading, error };
}
