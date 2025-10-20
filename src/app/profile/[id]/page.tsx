'use client';
import { AppLayout } from '@/components/app-layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useFirestore, useDoc, useCollection } from '@/firebase';
import { type FirestoreDocument } from '@/lib/types';
import { collection, query, where, doc, Timestamp } from 'firebase/firestore';
import { notFound, useParams } from 'next/navigation';
import { DocumentCard } from '@/components/document-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Mail, Calendar, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useMemo } from 'react';

export default function PublicProfilePage() {
  const { id } = useParams();
  const firestore = useFirestore();

  // --- Start of Data Fetching ---

  const userRef = useMemo(() => firestore ? doc(firestore, 'users', id as string) : null, [firestore, id]);
  const documentsQuery = useMemo(() => {
    if (!firestore) return null;
    const documentsRef = collection(firestore, 'documents');
    return query(documentsRef, where('uploaderId', '==', id as string));
  }, [firestore, id]);

  const { data: userSnapshot, loading: userLoading, error: userError } = useDoc(userRef);
  const { data: documentsSnapshot, loading: documentsLoading, error: documentsError } = useCollection(documentsQuery);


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
  
  // 2. Handle Not Found or Error State for the User
  if (userError || !userSnapshot?.exists()) {
    // Note: The useDoc hook will emit a permission error if that's the cause
    return notFound();
  }

  // 3. Render Content
  const user = userSnapshot.data();
  const photoURL = user?.photoURL || '';
  
  // Safely get the creation date
  let creationTime: Date | null = null;
  if (user.createdAt && typeof (user.createdAt as Timestamp)?.toDate === 'function') {
    creationTime = (user.createdAt as Timestamp).toDate();
  }

  return (
    <AppLayout>
      <div className="w-full max-w-4xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col sm:flex-row items-center gap-6 p-8 bg-card/50 rounded-xl">
            <Avatar className="w-32 h-32 text-4xl border-4 border-primary">
                <AvatarImage src={photoURL} alt={user.displayName || 'User'} />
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
            
            {/* Handle Document Errors Separately */}
            {documentsError && (
                <Alert variant="destructive">
                    <AlertTriangle className="h-4 w-4" />
                    <AlertTitle>Could Not Load Documents</AlertTitle>
                    <AlertDescription>
                        There was an error fetching this user's documents. This might be due to a misconfigured database query or permissions.
                    </AlertDescription>
                </Alert>
            )}

            {!documentsError && documentsSnapshot && documentsSnapshot.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {documentsSnapshot.map(doc => (
                        <DocumentCard key={doc.id} document={{ ...doc.data(), id: doc.id } as FirestoreDocument & { id: string }} />
                    ))}
                </div>
            ) : (
                !documentsError && (
                    <div className="text-center py-16 bg-card/50 rounded-lg border-2 border-dashed border-border">
                        <p className="text-lg text-muted-foreground">No documents uploaded yet.</p>
                    </div>
                )
            )}
        </div>
      </div>
    </AppLayout>
  );
}
