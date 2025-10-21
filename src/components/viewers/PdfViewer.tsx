'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Download } from 'lucide-react';

const PdfViewer = ({ fileUrl }: { fileUrl: string }) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-gray-100 p-8">
        <div className="text-center space-y-4">
          <div className="text-6xl mb-4">📄</div>
          <h3 className="text-xl font-semibold text-gray-900">PDF Viewer Blocked</h3>
          <p className="text-gray-600 mb-6">This PDF cannot be displayed in the browser due to security restrictions.</p>
          <div className="space-y-2">
            <Button onClick={() => window.open(fileUrl, '_blank')} className="w-full">
              <ExternalLink className="h-4 w-4 mr-2" />
              Open in New Tab
            </Button>
            <Button variant="outline" onClick={() => window.open(fileUrl, '_blank')} className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <iframe
        src={fileUrl}
        width="100%"
        height="100%"
        frameBorder="0"
        title="PDF Viewer"
        onError={() => setHasError(true)}
        onLoad={(e) => {
          // Check if iframe content is blocked after a delay
          setTimeout(() => {
            try {
              const iframe = e.target as HTMLIFrameElement;
              // Try to access iframe content to detect blocking
              const doc = iframe.contentDocument || iframe.contentWindow?.document;
              if (!doc) {
                setHasError(true);
                return;
              }
              // Check if the document contains error messages
              const bodyText = doc.body?.textContent || '';
              if (bodyText.includes('blocked') || bodyText.includes('contact the site owner')) {
                setHasError(true);
              }
            } catch {
              setHasError(true);
            }
          }, 2000);
        }}
      />
      {/* Fallback button overlay */}
      <div className="absolute top-4 right-4 z-10">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => window.open(fileUrl, '_blank')}
          className="bg-white/90 hover:bg-white"
        >
          <ExternalLink className="h-4 w-4 mr-1" />
          Open External
        </Button>
      </div>
    </div>
  );
};

export default PdfViewer;