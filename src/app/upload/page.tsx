import { AppLayout } from '@/components/app-layout';
import { UploadForm } from '@/components/upload-form';

export default function UploadPage() {
  return (
    <AppLayout>
      <div className="flex items-center">
        <h1 className="font-headline text-lg font-semibold md:text-2xl">Upload Document</h1>
      </div>
      <div className="mx-auto w-full max-w-4xl">
        <UploadForm />
      </div>
    </AppLayout>
  );
}
