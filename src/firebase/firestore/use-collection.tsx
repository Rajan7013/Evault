
'use client';

import { useEffect, useState } from 'react';
import {
  type Query,
  onSnapshot,
  type DocumentData,
} from 'firebase/firestore';

/**
 * A hook to get a Firestore collection in real-time.
 * @param query The collection query.
 * @returns The collection data.
 */
export function useCollection<T extends DocumentData>(query: Query<T>) {
  const [data, setData] = useState<T[] | null>(null);

  useEffect(() => {
    const unsubscribe = onSnapshot(query, (snapshot) => {
      const docs = snapshot.docs.map((doc) => doc.data() as T);
      setData(docs);
    });

    return () => unsubscribe();
  }, [query]);

  return data;
}
