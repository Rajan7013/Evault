import { Suspense } from 'react';
import { AppLayout } from '@/components/app-layout';
import { SearchPage } from '@/components/search-page';
import { Skeleton } from '@/components/ui/skeleton';

function SearchFallback() {
  return (
    <div className="space-y-3">
      <Skeleton className="h-9 w-full" />
      <div className="flex gap-2">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-8 w-24" />
      </div>
    </div>
  );
}

export default function SearchDocumentsPage() {
  return (
    <AppLayout>
      <Suspense fallback={<SearchFallback />}>
        <SearchPage />
      </Suspense>
    </AppLayout>
  );
}