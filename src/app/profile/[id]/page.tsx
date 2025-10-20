
'use client';
import { AppLayout } from '@/components/app-layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useFirestore } from '@/firebase';
import { type FirestoreDocument } from '@/lib/types';
import { collection, query, where, doc, Timestamp } from 'firebase/firestore';
import { useCollection, useDocument } from 'react-firebase-hooks/firestore';
import { notFound, useParams } from 'next/navigation';
import { DocumentCard } from '@/components/document-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Mail, Calendar, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export default function ProfilePage() {
  const { id } = useParams();
  const firestore = useFirestore();

  const userRef = doc(firestore, 'users', id as string);
  const [userSnapshot, userLoading, userError] = useDocument(userRef);

  const documentsRef = collection(firestore, 'documents');
  const userDocumentsQuery = query(documentsRef, where('uploaderId', '==', id));
  const [documentsSnapshot, documentsLoading, documentsError] = useCollection(userDocumentsQuery);

  // --- Start of Render Logic ---

  // 1. Handle Loading State
  if (userLoading || documentsLoading) {
    return (
      <AppLayout>
        <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-6 p-8 bg-card/50 rounded-xl">
            <Skeleton className="w-32 h-32 rounded-full" />
            <div className="text-center sm:text-left space-y-2">
              <Skeleton className="h-8 w-48" />
              <Skeleton className="h-6 w-64" />
            </div>
          </div>
          <div>
            <Skeleton className="h-8 w-1/3 mb-4" />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex flex-col space-y-3">
                  <Skeleton className="h-[200px] w-full rounded-xl" />
                  <div className="space-y-2">
                    <Skeleton className="h-4 w-4/5" />
                    <Skeleton className="h-4 w-2/5" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </AppLayout>
    );
  }

  // 2. Handle Error States
  if (userError || documentsError) {
     return (
      <AppLayout>
        <div className="w-full max-w-4xl mx-auto">
          <Alert variant="destructive">
            <AlertTriangle className="h-4 w-4" />
            <AlertTitle>Error Fetching Data</AlertTitle>
            <AlertDescription>
              <p>There was an error loading the profile data. This can happen if the database queries are misconfigured or if there are issues with security rules.</p>
              <p className="mt-2 font-mono text-xs">
                <strong>User Error:</strong> {userError?.message || 'None'}
                <br />
                <strong>Documents Error:</strong> {documentsError?.message || 'None'}
              </p>
            </AlertDescription>
          </Alert>
        </div>
      </AppLayout>
    );
  }
  
  // 3. Handle Not Found State
  if (!userSnapshot || !userSnapshot.exists()) {
    notFound();
  }

  // 4. Render Content
  const user = userSnapshot.data();
  
  // Safely get the creation date
  let creationTime: Date | null = null;
  if (user.createdAt && typeof (user.createdAt as Timestamp).toDate === 'function') {
    creationTime = (user.createdAt as Timestamp).toDate();
  }

  return (
    <AppLayout>
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row items-center gap-6 p-8 bg-card/50 rounded-xl">
            <Avatar className="w-32 h-32 text-4xl border-4 border-primary">
                <AvatarImage src={user.photoURL || ''} alt={user.displayName || 'User'} />
                <AvatarFallback>{user.displayName?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="text-center sm:text-left">
                <h1 className="font-headline text-4xl font-bold text-foreground">{user.displayName}</h1>
                <div className="flex items-center gap-4 mt-2 text-muted-foreground justify-center sm:justify-start">
                    <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        <span>{user.email}</span>
                    </div>
                    {creationTime && 
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Joined {format(creationTime, 'MMMM yyyy')}</span>
                        </div>
                    }
                </div>
            </div>
        </div>

        <div>
            <h2 className="font-headline text-2xl font-bold text-foreground mb-4">Uploaded Documents</h2>
            {documentsSnapshot && documentsSnapshot.docs.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {documentsSnapshot.docs.map(doc => (
                        <DocumentCard key={doc.id} document={{ ...doc.data(), id: doc.id } as FirestoreDocument & { id: string }} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-card/50 rounded-lg border-2 border-dashed border-border">
                    <p className="text-lg text-muted-foreground">No documents uploaded yet.</p>
                </div>
            )}
        </div>
      </div>
    </AppLayout>
  );
}
