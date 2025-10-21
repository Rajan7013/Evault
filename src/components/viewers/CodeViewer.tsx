'use client';

import { useEffect, useState } from 'react';

const CodeViewer = ({ fileUrl, language }: { fileUrl: string, language: string }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(fileUrl)
      .then(res => {
        if (!res.ok) throw new Error('Failed to fetch');
        return res.text();
      })
      .then(text => {
        setContent(text);
        setLoading(false);
      })
      .catch(() => {
        setContent('Content blocked due to CORS restrictions. Click the download button to view this file.');
        setLoading(false);
      });
  }, [fileUrl]);

  if (loading) return <div className="text-white p-4">Loading content...</div>;

  return (
    <div className="h-full w-full overflow-auto bg-gray-900 text-white p-4">
      <pre className="whitespace-pre-wrap font-mono text-sm">
        {content}
      </pre>
    </div>
  );
};

export default CodeViewer;