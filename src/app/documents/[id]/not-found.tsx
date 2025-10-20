import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { FileX, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-6 p-8">
        <div className="flex justify-center">
          <FileX className="h-24 w-24 text-muted-foreground" />
        </div>
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-foreground">Document Not Found</h1>
          <p className="text-muted-foreground max-w-md">
            The document you're looking for doesn't exist or may have been moved, edited, or deleted.
          </p>
        </div>
        <div className="flex gap-4 justify-center">
          <Button asChild variant="outline">
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild>
            <Link href="/upload">
              Upload Document
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}