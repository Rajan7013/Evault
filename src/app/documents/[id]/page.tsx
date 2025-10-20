'use client';

import { DocumentView } from '@/components/document-view';
import { notFound, useParams } from 'next/navigation';
import { useAuthContext } from '@/lib/auth-provider';
import { getDocument, getComments, trackDocumentView } from '@/lib/documents';
import type { Document, Comment } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect, useState } from 'react';

export default function DocumentPage() {
  const params = useParams();
  const id = params.id as string;
  const { user } = useAuthContext();
  const [document, setDocument] = useState<Document | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDocument() {
      try {
        const [docData, commentsData] = await Promise.all([
          getDocument(id),
          getComments(id)
        ]);
        
        setDocument(docData);
        setComments(commentsData);
        
        // Track view if user is logged in
        if (user) {
          await trackDocumentView(id, user.id);
        }
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDocument();
  }, [id, user]);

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
          <p className="text-muted-foreground">{error || 'This document may have been moved, edited, or deleted.'}</p>
          <button onClick={() => window.history.back()} className="px-4 py-2 bg-primary text-primary-foreground rounded">
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background text-foreground">
      <DocumentView document={{ ...document, comments }} />
    </div>
  );
}