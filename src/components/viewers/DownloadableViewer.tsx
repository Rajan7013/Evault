'use client';

import { Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const DownloadableViewer = ({ fileUrl, fileName }: { fileUrl: string, fileName: string }) => {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center text-white bg-gray-800 p-8 text-center">
      <div className="text-6xl mb-6">📦</div>
      <h2 className="text-xl font-semibold mb-2">{fileName}</h2>
      <p className="text-gray-400 mb-8">A preview for this file type is not available.</p>
      <Button
        onClick={() => window.open(fileUrl, '_blank')}
        className="bg-blue-600 hover:bg-blue-700"
      >
        <Download className="h-4 w-4 mr-2" />
        Download File
      </Button>
    </div>
  );
};

export default DownloadableViewer;