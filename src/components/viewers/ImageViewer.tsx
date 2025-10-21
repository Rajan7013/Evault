'use client';

const ImageViewer = ({ fileUrl, alt }: { fileUrl: string, alt: string }) => {
  return (
    <div className="h-full w-full flex items-center justify-center p-4 bg-black">
      <img
        src={fileUrl}
        alt={alt}
        className="max-w-full max-h-full object-contain"
      />
    </div>
  );
};

export default ImageViewer;