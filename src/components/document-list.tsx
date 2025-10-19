'use client';

import { DocumentCard } from './document-card';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import { useFirestore } from '@/firebase';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { useCollection } from 'react-firebase-hooks/firestore';
import type { FirestoreDocument } from '@/lib/types';
import { Skeleton } from './ui/skeleton';

export function DocumentList() {
  const firestore = useFirestore();

  const documentsRef = collection(firestore, 'documents');
  const allQuery = query(documentsRef, orderBy('uploadDate', 'desc'));
  const recentQuery = query(documentsRef, orderBy('uploadDate', 'desc'), limit(8));
  const popularQuery = query(documentsRef, orderBy('downloads', 'desc'), limit(8));

  const [allDocuments, allLoading] = useCollection(allQuery);
  const [recentDocuments, recentLoading] = useCollection(recentQuery);
  const [popularDocuments, popularLoading] = useCollection(popularQuery);

  const DocumentGrid = ({ documents, loading, count = 8 }: { documents: any[] | undefined, loading: boolean, count?: number }) => {
    if (loading) {
      return (
        <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4 mt-6">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[200px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-2/5" />
              </div>
            </div>
          ))}
        </div>
      );
    }
    
    if (!documents || documents.length === 0) {
      return <p className="mt-6 text-center text-muted-foreground">No documents found.</p>
    }

    return (
      <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4 mt-6">
        {documents.map((doc) => (
          <DocumentCard key={doc.id} document={{ ...doc.data(), id: doc.id } as FirestoreDocument & { id: string }} />
        ))}
      </div>
    );
  };
  
  return (
    <Tabs defaultValue="all">
        <div className="flex items-center">
            <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="recent">Recent</TabsTrigger>
            <TabsTrigger value="popular">Popular</TabsTrigger>
            </TabsList>
        </div>
        <TabsContent value="all">
            <DocumentGrid documents={allDocuments?.docs} loading={allLoading} count={allDocuments?.docs.length || 4} />
        </TabsContent>
        <TabsContent value="recent">
            <DocumentGrid documents={recentDocuments?.docs} loading={recentLoading} />
        </TabsContent>
        <TabsContent value="popular">
            <DocumentGrid documents={popularDocuments?.docs} loading={popularLoading} />
        </TabsContent>
    </Tabs>
  );
}
