'use client';

import { DocumentView } from '@/components/document-view';
import { notFound, useParams } from 'next/navigation';
import { useFirestore } from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { useDocument } from 'react-firebase-hooks/firestore';
import type { FirestoreDocument } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection } from 'react-firebase-hooks/firestore';

export default function DocumentPage() {
  const params = useParams();
  const id = params.id as string;
  const firestore = useFirestore();
  const documentRef = doc(firestore, 'documents', id);
  const [documentSnapshot, loading, error] = useDocument(documentRef);

  const commentsRef = collection(firestore, 'documents', id, 'comments');
  const [commentsSnapshot] = useCollection(commentsRef);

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
    uploader: {
        id: documentData.uploaderId,
        name: documentData.uploader.name,
        avatarUrl: documentData.uploader.avatarUrl,
    },
    comments: commentsSnapshot?.docs.map(doc => ({ ...doc.data(), id: doc.id })) || [],
  };

  return (
    <div className="bg-background text-foreground">
      <DocumentView document={document as any} />
    </div>
  );
}
