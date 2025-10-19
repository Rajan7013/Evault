
'use client';

import { useEffect, useState } from 'react';
import {
  type DocumentReference,
  onSnapshot,
  type DocumentData,
} from 'firebase/firestore';

/**
 * A hook to get a Firestore document in real-time.
 * @param ref The document reference.
 * @returns The document data.
 */
export function useDoc<T extends DocumentData>(ref: DocumentReference<T>) {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(ref, (doc) => {
      setData(doc.data() as T);
    });

    return () => unsubscribe();
  }, [ref]);

  return data;
}
