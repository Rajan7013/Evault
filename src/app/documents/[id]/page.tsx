
'use client';

import { DocumentView } from '@/components/document-view';
import { notFound, useParams } from 'next/navigation';
import { useFirestore, useUser } from '@/firebase';
import { doc, collection, increment, updateDoc } from 'firebase/firestore';
import { useDocument } from 'react-firebase-hooks/firestore';
import type { FirestoreDocument } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useCollection } from 'react-firebase-hooks/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useEffect } from 'react';

export default function DocumentPage() {
  const params = useParams();
  const id = params.id as string;
  const firestore = useFirestore();
  const { data: user } = useUser();
  const documentRef = doc(firestore, 'documents', id);

  const [documentSnapshot, loading, error] = useDocument(documentRef);

  useEffect(() => {
    if (documentSnapshot?.exists()) {
      // Increment views only if the user is not the uploader
      const data = documentSnapshot.data();
      if (user && data && user.uid !== data.uploaderId) {
        updateDoc(documentRef, {
          views: increment(1)
        }).catch(e => {
           errorEmitter.emit('permission-error', new FirestorePermissionError({
              path: documentRef.path,
              operation: 'update',
           }));
        });
      }
    }
  }, [documentSnapshot, documentRef, user]);


  const commentsRef = collection(firestore, 'documents', id, 'comments');
  const [commentsSnapshot] = useCollection(commentsRef);
  
  const handleLike = async () => {
    if (!user || !firestore) return;
    
    updateDoc(documentRef, {
      likes: increment(1)
    }).catch(e => {
       errorEmitter.emit('permission-error', new FirestorePermissionError({
          path: documentRef.path,
          operation: 'update',
       }));
    });
  };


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
    // If the error is a permission error, we can show a specific message
    if (error?.code === 'permission-denied') {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: documentRef.path,
        operation: 'get',
      }));
      // Render a fallback or a more graceful error UI instead of just notFound()
      return (
          <div className="p-8 text-center">
              <h1 className="text-2xl font-bold text-destructive">Access Denied</h1>
              <p className="text-muted-foreground">You do not have permission to view this document.</p>
          </div>
      );
    }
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
      <DocumentView document={document as any} onLike={handleLike} />
    </div>
  );
}

    