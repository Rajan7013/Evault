
'use client';

import type { Document } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ThumbsUp, MessageSquare, Download, ArrowLeft } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { format } from 'date-fns';
import { Textarea } from './ui/textarea';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { ScrollArea } from './ui/scroll-area';

interface DocumentViewProps {
  document: Document;
}

export function DocumentView({ document }: DocumentViewProps) {

  const getFileViewer = () => {
    const { documentType, fileUrl, thumbnailUrl, title } = document;
    const isEmbeddable = ['PDF', 'Exam Paper', 'Notes'].includes(documentType);

    if (documentType === 'Image') {
      return (
        <div className="relative w-full h-full">
          <Image
            src={fileUrl}
            alt={title}
            fill
            className="object-contain"
          />
        </div>
      );
    }
    
    // Use Google Docs viewer for Word and PPT for better compatibility
    if (documentType === 'Word' || documentType === 'PPT') {
        const googleDocsUrl = `https://docs.google.com/gview?url=${encodeURIComponent(fileUrl)}&embedded=true`;
        return (
            <iframe
                src={googleDocsUrl}
                className="w-full h-full"
                title={title}
                frameBorder="0"
            />
        );
    }

    if (isEmbeddable) {
        return (
            <iframe
            src={fileUrl}
            className="w-full h-full"
            title={title}
            />
        );
    }
    
    // Fallback for non-embeddable types
    return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gray-800 text-white">
            <Image
                src={thumbnailUrl}
                alt={title}
                width={400}
                height={300}
                className="rounded-lg object-cover"
            />
            <p className="mt-4 mb-2 text-lg">This file type cannot be previewed directly.</p>
            <Button asChild>
                <a href={fileUrl} target="_blank" rel="noopener noreferrer">
                    <Download className="mr-2 h-4 w-4" />
                    Open File in New Tab
                </a>
            </Button>
        </div>
    );
  };

  return (
    <div className="relative h-screen w-screen bg-gray-900">
      <div className="absolute inset-0">
        {getFileViewer()}
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      </div>

      <div className="absolute top-4 left-4">
        <Button asChild variant="secondary" className="rounded-full h-12 w-12 p-0">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
            <span className="sr-only">Back to Documents</span>
          </Link>
        </Button>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-2 rounded-full bg-card/80 p-2 shadow-2xl backdrop-blur-md">
          <Button variant="ghost" className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-primary/10 hover:text-primary">
            <ThumbsUp className="h-6 w-6" />
          </Button>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-primary/10 hover:text-primary">
                <MessageSquare className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="flex flex-col">
              <SheetHeader>
                <SheetTitle className="flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Comments ({document.comments.length})
                </SheetTitle>
              </SheetHeader>
              <div className="flex-1 flex flex-col justify-between">
                <ScrollArea className="flex-1 pr-4 -mr-4">
                  <div className="space-y-6 py-4">
                    {document.comments.length > 0 ? (
                       document.comments.map((comment) => (
                        <div key={comment.id} className="flex gap-4">
                          <Avatar>
                            <AvatarImage src={comment.user.avatarUrl} />
                            <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-semibold">{comment.user.name}</p>
                              <p className="text-xs text-muted-foreground">
                                {format(new Date(comment.createdAt), 'MMM d, yyyy')}
                              </p>
                            </div>
                            <p className="text-muted-foreground mt-1">{comment.text}</p>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-muted-foreground text-center py-8">No comments yet.</p>
                    )}
                  </div>
                </ScrollArea>
                <div className="mt-auto pt-4 border-t">
                  <div className="flex gap-2">
                    <Avatar>
                      <AvatarImage src={document.uploader.avatarUrl} />
                      <AvatarFallback>{document.uploader.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <Textarea placeholder="Add a comment..." className="flex-1"/>
                  </div>
                  <Button className="mt-2 w-full">Post Comment</Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Button variant="ghost" className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-primary/10 hover:text-primary" asChild>
            <a href={document.fileUrl} target="_blank" rel="noopener noreferrer">
              <Download className="h-6 w-6" />
            </a>
          </Button>
        </div>
      </div>
    </div>
  );
}

    