import { DocumentView } from '@/components/document-view';
import { mockDocuments } from '@/lib/mock-data';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import { Header } from '@/components/header';

export default function DocumentPage({ params }: { params: { id: string } }) {
  const document = mockDocuments.find((doc) => doc.id === params.id);

  if (!document) {
    notFound();
  }

  return (
    <div className="min-h-screen w-full bg-background">
      <Header />
      <main className="p-6 lg:p-8">
        <Button asChild variant="outline" className="mb-6">
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Documents
          </Link>
        </Button>
        <DocumentView document={document} />
      </main>
    </div>
  );
}
