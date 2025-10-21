'use client';

import { DocumentView } from '@/components/document-view';
import { CommentsSection } from '@/components/comments-section';
import { ReactionsBar } from '@/components/reactions-bar';
import { notFound, useParams } from 'next/navigation';
import { useAuthContext } from '@/lib/auth-provider';
import { useDocument, useTrackView } from '@/hooks/use-documents';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect } from 'react';

export default function DocumentPage() {
  const params = useParams();
  const id = params?.id as string;
  
  if (!id) {
    notFound();
  }
  
  const { user } = useAuthContext();
  const { data: document, isLoading: loading, error } = useDocument(id);
  const trackView = useTrackView();

  useEffect(() => {
    if (user && document) {
      trackView.mutate({ documentId: id, userId: user.id });
    }
  }, [id, user, document, trackView]);

  if (loading) {
    return (
      <div className="p-8">
        <Skeleton className="h-16 w-1/2 mb-4" />
        <Skeleton className="h-8 w-1/3 mb-8" />
        <Skeleton className="w-full h-[60vh]" />
      </div>
    );
  }

  if (error || !document) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-6 p-8">
          <h1 className="text-3xl font-bold text-foreground">Document Not Found</h1>
          <p className="text-muted-foreground">{error?.message || 'This document may have been moved, edited, or deleted.'}</p>
          <button onClick={() => window.history.back()} className="px-4 py-2 bg-primary text-primary-foreground rounded">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground">
      <DocumentView document={document} />
      
      <div className="container mx-auto px-4 py-8 space-y-8">
        <ReactionsBar 
          documentId={document.id} 
          initialCounts={{
            likes: document.likes || 0,
            loves: document.loves || 0,
            happy: document.happy || 0,
            shared: document.shared || 0
          }} 
        />
        
        <CommentsSection documentId={document.id} />
      </div>
    </div>
  );
}