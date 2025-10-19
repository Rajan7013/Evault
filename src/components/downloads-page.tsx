'use client';

import { DocumentCard } from '@/components/document-card';
import { mockDocuments } from '@/lib/mock-data';
import { DownloadCloud, WifiOff } from 'lucide-react';
import { Button } from './ui/button';
import Link from 'next/link';

export function DownloadsPage() {
  // For demonstration, we'll show a few documents as "downloaded"
  const downloadedDocuments = mockDocuments.slice(0, 4);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <DownloadCloud className="h-10 w-10 text-primary" />
          <div>
            <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">
              My Downloads
            </h1>
            <p className="text-muted-foreground mt-1">
              Documents you have saved for offline access.
            </p>
          </div>
        </div>
      </div>

      {downloadedDocuments.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {downloadedDocuments.map((doc) => (
            <DocumentCard key={doc.id} document={doc} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center py-20 bg-card/50 rounded-lg border-2 border-dashed border-border">
            <WifiOff className="h-16 w-16 text-muted-foreground mb-4" />
            <h2 className="text-2xl font-semibold text-foreground">No Documents Saved Offline</h2>
            <p className="text-muted-foreground mt-2 max-w-md">
                It looks like you haven't saved any documents for offline viewing yet. Browse the library and download files to access them here.
            </p>
            <Button asChild className="mt-6">
                <Link href="/documents">Browse Documents</Link>
            </Button>
        </div>
      )}
    </div>
  );
}
