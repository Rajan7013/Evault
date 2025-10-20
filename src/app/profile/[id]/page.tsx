
'use client';
import { AppLayout } from '@/components/app-layout';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useFirestore } from '@/firebase';
import { FirestoreDocument } from '@/lib/types';
import { collection, query, where, doc } from 'firebase/firestore';
import { useCollection, useDocument } from 'react-firebase-hooks/firestore';
import { notFound, useParams } from 'next/navigation';
import { DocumentCard } from '@/components/document-card';
import { Skeleton } from '@/components/ui/skeleton';
import { Mail, Calendar } from 'lucide-react';
import { format } from 'date-fns';

// Custom hook to get user data from firestore users collection by id
function useUserProfile(id: string) {
    const firestore = useFirestore();
    const userRef = doc(firestore, 'users', id);
    const [userSnapshot, loading, error] = useDocument(userRef);

    if (error) {
        console.error("Error fetching user:", error);
        return [null, loading] as const;
    }
    
    if (loading) {
        return [null, true] as const;
    }

    if (userSnapshot?.exists()) {
      const user = userSnapshot.data();
      // The creationTime might be a Firestore Timestamp, so we need to convert it.
      const creationTime = user.createdAt?.toDate ? user.createdAt.toDate() : user.createdAt;

      return [{ 
        ...user,
        // Ensure photoURL is present, even if it's an empty string.
        photoURL: user.photoURL || '',
        metadata: {
            creationTime: creationTime
        }
      }, loading] as const;
    }
    
    return [null, loading] as const;
}

export default function ProfilePage() {
  const { id } = useParams();
  const firestore = useFirestore();
  const [user, userLoading] = useUserProfile(id as string);
  
  const documentsRef = collection(firestore, 'documents');
  const userDocumentsQuery = query(documentsRef, where('uploaderId', '==', id));
  const [documents, documentsLoading] = useCollection(userDocumentsQuery);

  if (userLoading) {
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

  if (!user) {
    notFound();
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
                    {user.metadata?.creationTime && 
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Joined {format(new Date(user.metadata.creationTime), 'MMMM yyyy')}</span>
                        </div>
                    }
                </div>
            </div>
        </div>

        <div>
            <h2 className="font-headline text-2xl font-bold text-foreground mb-4">Uploaded Documents</h2>
            {documentsLoading ? (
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
            ) : documents && documents.docs.length > 0 ? (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {documents.docs.map(doc => (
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
