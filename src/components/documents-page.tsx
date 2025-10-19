
'use client';

import { DocumentList } from '@/components/document-list';

export function DocumentsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">
          Browse Documents
        </h1>
      </div>
      
      <DocumentList />
    </div>
  );
}
