import { AppLayout } from '@/components/app-layout';
import { DocumentList } from '@/components/document-list';

export default function Home() {
  return (
    <AppLayout>
      <DocumentList />
    </AppLayout>
  );
}