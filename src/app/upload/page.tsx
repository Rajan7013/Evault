import { AppLayout } from '@/components/app-layout';
import { UploadForm } from '@/components/upload-form';

export default function UploadPage() {
  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <UploadForm />
      </div>
    </AppLayout>
  );
}