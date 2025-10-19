import { DocumentView } from '@/components/document-view';
import { mockDocuments } from '@/lib/mock-data';
import { notFound } from 'next/navigation';

export default function DocumentPage({ params }: { params: { id: string } }) {
  const document = mockDocuments.find((doc) => doc.id === params.id);

  if (!document) {
    notFound();
  }

  return (
    <div className="bg-background text-foreground">
      <DocumentView document={document} />
    </div>
  );
}
