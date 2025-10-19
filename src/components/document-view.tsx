'use client';

import type { Document } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ThumbsUp, MessageSquare, Download, ArrowLeft, X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { format } from 'date-fns';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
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
  return (
    <div className="relative h-screen w-screen bg-gray-900">
      <div className="absolute inset-0">
        <Image
          src={document.thumbnailUrl}
          alt={document.title}
          fill
          className="object-contain"
          data-ai-hint={document.thumbnailHint}
        />
        <div className="absolute inset-0 bg-black/10" />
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

          <Button variant="ghost" className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-primary/10 hover:text-primary">
            <Download className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </div>
  );
}
