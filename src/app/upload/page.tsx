
import { AppLayout } from '@/components/app-layout';
import { UploadForm } from '@/components/upload-form';

export default function UploadPage() {
  return (
    <AppLayout>
      <div className="mx-auto w-full max-w-4xl">
        <UploadForm />
      </div>
    </AppLayout>
  );
}

    