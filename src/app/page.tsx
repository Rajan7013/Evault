import { AppLayout } from '@/components/app-layout';
import { DocumentsPage } from '@/components/documents-page';

export default function Home() {
  return (
    <AppLayout>
      <DocumentsPage />
    </AppLayout>
  );
}
