'use client';

import { DocumentView } from '@/components/document-view';
import { notFound } from 'next/navigation';
import { useFirestore } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useDocument } from 'react-firebase-hooks/firestore';
import type { FirestoreDocument } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

export default function DocumentPage({ params }: { params: { id: string } }) {
  const firestore = useFirestore();
  const documentRef = doc(firestore, 'documents', params.id);
  const [documentSnapshot, loading, error] = useDocument(documentRef);

  if (loading) {
    return (
      <div className="p-8">
        <Skeleton className="h-16 w-1/2 mb-4" />
        <Skeleton className="h-8 w-1/3 mb-8" />
        <Skeleton className="w-full h-[60vh]" />
      </div>
    );
  }

  if (error || !documentSnapshot || !documentSnapshot.exists()) {
    notFound();
  }

  const documentData = documentSnapshot.data() as FirestoreDocument;
  
  const document = {
    ...documentData,
    id: documentSnapshot.id,
    // The 'uploader' field in Firestore is a map, but the component expects a User object.
    // We can map it here. In a real app, you might fetch full user profiles.
    uploader: {
        id: documentData.uploaderId,
        name: documentData.uploader.name,
        avatarUrl: documentData.uploader.avatarUrl,
    },
    // Mocking comments for now, will connect to Firestore later.
    comments: [], 
    // Mocking stats for now
    views: Math.floor(Math.random() * 2000),
    downloads: Math.floor(Math.random() * 1000),
    likes: Math.floor(Math.random() * 500),
  };

  return (
    <div className="bg-background text-foreground">
      <DocumentView document={document as any} />
    </div>
  );
}
