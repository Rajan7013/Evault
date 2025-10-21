'use client';

import { useMemo } from 'react';
import OfficeViewer from './viewers/OfficeViewer';
import PdfViewer from './viewers/PdfViewer';
import ImageViewer from './viewers/ImageViewer';
import CodeViewer from './viewers/CodeViewer';
import DownloadableViewer from './viewers/DownloadableViewer';

interface DocumentViewerProps {
  fileUrl: string;
  fileName: string;
}

const DocumentViewer = ({ fileUrl, fileName }: DocumentViewerProps) => {
  const extension = useMemo(() => fileName.split('.').pop()?.toLowerCase(), [fileName]);

  switch (extension) {
    case 'doc':
    case 'docx':
    case 'ppt':
    case 'pptx':
    case 'xls':
    case 'xlsx':
      return <OfficeViewer fileUrl={fileUrl} />;

    case 'pdf':
      return <PdfViewer fileUrl={fileUrl} />;

    case 'png':
    case 'jpg':
    case 'jpeg':
    case 'gif':
    case 'webp':
    case 'svg':
      return <ImageViewer fileUrl={fileUrl} alt={fileName} />;

    case 'txt':
    case 'csv':
    case 'json':
    case 'md':
    case 'css':
    case 'html':
      return <CodeViewer fileUrl={fileUrl} language={extension} />;
    
    case 'zip':
    default:
      return <DownloadableViewer fileUrl={fileUrl} fileName={fileName} />;
  }
};

export default DocumentViewer;