
'use client';

import { DocumentView } from '@/components/document-view';
import { notFound, useParams } from 'next/navigation';
import { useFirestore, useUser, useDoc, useCollection } from '@/firebase';
import { doc, collection, increment, updateDoc } from 'firebase/firestore';
import type { FirestoreDocument, Comment } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useEffect, useMemo } from 'react';

export default function DocumentPage() {
  const params = useParams();
  const id = params.id as string;
  const firestore = useFirestore();
  const { data: user } = useUser();
  
  const documentRef = useMemo(() => firestore ? doc(firestore, 'documents', id) : null, [firestore, id]);
  const commentsRef = useMemo(() => firestore ? collection(firestore, 'documents', id, 'comments') : null, [firestore, id]);

  const { data: documentSnapshot, loading: documentLoading, error: documentError } = useDoc(documentRef);
  const { data: commentsSnapshot, loading: commentsLoading, error: commentsError } = useCollection(commentsRef);

  useEffect(() => {
    if (documentSnapshot?.exists()) {
      // Increment views only if the user is not the uploader
      const data = documentSnapshot.data();
      if (user && data && user.uid !== data.uploaderId && firestore && documentRef) {
        updateDoc(documentRef, {
          views: increment(1)
        }).catch(e => {
           errorEmitter.emit('permission-error', new FirestorePermissionError({
              path: documentRef.path,
              operation: 'update',
              requestResourceData: { views: 'increment' }
           }));
        });
      }
    }
  }, [documentSnapshot, documentRef, user, firestore]);

  if (documentLoading || commentsLoading) {
    return (
      <div className="p-8">
        <Skeleton className="h-16 w-1/2 mb-4" />
        <Skeleton className="h-8 w-1/3 mb-8" />
        <Skeleton className="w-full h-[60vh]" />
      </div>
    );
  }

  if (documentError || commentsError) {
      // Error is emitted by the hook
      return (
          <div className="p-8 text-center">
              <h1 className="text-2xl font-bold text-destructive">Access Denied</h1>
              <p className="text-muted-foreground">There was an error loading this document. You may not have permission to view it.</p>
          </div>
      );
  }

  if (!documentSnapshot?.exists()) {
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
    comments: commentsSnapshot?.map(doc => ({ ...doc.data(), id: doc.id } as Comment & {id: string})) || [],
  };

  return (
    <div className="bg-background text-foreground">
      <DocumentView document={document as any} />
    </div>
  );
}
