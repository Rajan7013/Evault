
'use client';

import type { Document, Comment as CommentType } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ThumbsUp, MessageSquare, Download, ArrowLeft, ZoomIn, ZoomOut, SearchX } from 'lucide-react';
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
import React, { useState, useRef, MouseEvent } from 'react';
import { useFirestore, useUser } from '@/firebase';
import { collection, addDoc, serverTimestamp, doc, updateDoc, increment } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

interface DocumentViewProps {
  document: Document & { comments: (CommentType & {id: string})[] };
  onLike: () => void;
}

export function DocumentView({ document, onLike }: DocumentViewProps) {
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const imageRef = useRef<HTMLDivElement>(null);
  const [commentText, setCommentText] = useState('');
  const user = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const handlePostComment = () => {
    if (!user.data || !commentText.trim() || !firestore) return;

    const commentsRef = collection(firestore, 'documents', document.id, 'comments');
    const newComment = {
        text: commentText,
        userId: user.data.uid,
        user: {
          name: user.data.displayName,
          avatarUrl: user.data.photoURL,
        },
        createdAt: serverTimestamp(),
    };
    
    addDoc(commentsRef, newComment)
    .then(() => {
        setCommentText('');
        toast({
            title: 'Comment posted!',
        });
    })
    .catch((error) => {
      errorEmitter.emit('permission-error', new FirestorePermissionError({
        path: commentsRef.path,
        operation: 'create',
        requestResourceData: newComment
      }));
    });
  };


  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
    setDragStart({ x: e.clientX - position.x, y: e.clientY - position.y });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    setPosition({
      x: e.clientX - dragStart.x,
      y: e.clientY - dragStart.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    e.preventDefault();
    const zoomFactor = 0.1;
    const newScale = e.deltaY > 0 ? scale - zoomFactor : scale + zoomFactor;
    if (newScale >= 0.5 && newScale <= 5) {
      setScale(newScale);
    }
  };

  const resetZoom = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };

  const handleLike = () => {
    if (!user.data || !firestore) return;
    const documentRef = doc(firestore, 'documents', document.id);
    
    updateDoc(documentRef, {
      likes: increment(1)
    }).catch(e => {
       errorEmitter.emit('permission-error', new FormDataEvent('permission-error', new FirestorePermissionError({
          path: documentRef.path,
          operation: 'update',
       })));
    });
  };
  
  const getFileViewer = () => {
    const { documentType, fileUrl, title } = document;

    if (documentType === 'Image') {
      return (
        <div 
          className="relative w-full h-full overflow-hidden cursor-grab active:cursor-grabbing"
          ref={imageRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
        >
          <div
            className="absolute"
            style={{
              left: `50%`,
              top: `50%`,
              transform: `translate(-50%, -50%) translate(${position.x}px, ${position.y}px) scale(${scale})`,
              transition: isDragging ? 'none' : 'transform 0.1s ease-out',
            }}
          >
            <Image
              src={fileUrl}
              alt={title}
              width={1920}
              height={1080}
              className="max-w-none h-auto w-auto object-contain"
              draggable="false"
            />
          </div>
        </div>
      );
    }
    
    if (documentType === 'Word' || documentType === 'PPT') {
        const officeViewerUrl = `https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(fileUrl)}`;
        return (
            <iframe
                src={officeViewerUrl}
                className="w-full h-full"
                title={title}
                frameBorder="0"
            />
        );
    }

    if (documentType === 'PDF' || documentType === 'Exam Paper' || documentType === 'Notes') {
        return (
            <iframe
            src={fileUrl}
            className="w-full h-full"
            title={title}
            />
        );
    }
    
    return (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gray-800 text-white p-8 text-center">
            <Image
                src={document.thumbnailUrl}
                alt={title}
                width={400}
                height={300}
                className="rounded-lg object-cover"
                data-ai-hint={document.thumbnailHint}
            />
            <p className="mt-4 mb-2 text-lg font-semibold">This file type cannot be previewed directly.</p>
            <p className="text-muted-foreground mb-4">Some files, especially from private servers, may have viewing restrictions.</p>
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
    <div className="relative h-screen w-screen bg-background">
      <div className="absolute inset-0">
        {getFileViewer()}
      </div>

      <div className="absolute top-4 left-4 z-10">
        <Button asChild variant="secondary" className="rounded-full h-12 w-12 p-0 shadow-lg">
          <Link href="/">
            <ArrowLeft className="h-6 w-6" />
            <span className="sr-only">Back to Documents</span>
          </Link>
        </Button>
      </div>
      
      <div className="absolute bottom-4 left-4 z-10 flex items-center gap-2 rounded-full bg-card/80 p-2 shadow-2xl shadow-primary/20 backdrop-blur-md">
          <Button variant="ghost" onClick={handleLike} className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-accent/20 hover:text-accent">
              <ThumbsUp className="h-6 w-6" />
          </Button>

          <Sheet>
              <SheetTrigger asChild>
              <Button variant="ghost" className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-accent/20 hover:text-accent">
                  <MessageSquare className="h-6 w-6" />
              </Button>
              </SheetTrigger>
              <SheetContent side="right" className="flex flex-col bg-card border-l-border">
              <SheetHeader>
                  <SheetTitle className="flex items-center gap-2 text-foreground">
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
                              <AvatarFallback>{comment.user.name?.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                              <div className="flex items-center gap-2">
                              <p className="font-semibold text-foreground">{comment.user.name}</p>
                              {comment.createdAt && <p className="text-xs text-muted-foreground">
                                  {format(new Date(comment.createdAt.toDate()), 'MMM d, yyyy')}
                              </p>}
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
                  {user.data && <div className="mt-auto pt-4 border-t">
                  <div className="flex gap-2">
                      <Avatar>
                      <AvatarImage src={user.data.photoURL || ''} />
                      <AvatarFallback>{user.data.displayName?.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <Textarea placeholder="Add a comment..." className="flex-1 bg-input text-foreground" value={commentText} onChange={(e) => setCommentText(e.target.value)} />
                  </div>
                  <Button className="mt-2 w-full" onClick={handlePostComment}>Post Comment</Button>
                  </div>}
              </div>
              </SheetContent>
          </Sheet>

          <Button variant="ghost" className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-accent/20 hover:text-accent" asChild>
              <a href={document.fileUrl} target="_blank" rel="noopener noreferrer">
              <Download className="h-6 w-6" />
              </a>
          </Button>
      </div>

      {document.documentType === 'Image' && (
          <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2 rounded-full bg-card/80 p-2 shadow-2xl shadow-primary/20 backdrop-blur-md">
              <Button variant="ghost" onClick={() => setScale(s => Math.min(s + 0.2, 5))} className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-accent/20 hover:text-accent">
                  <ZoomIn className="h-6 w-6" />
              </Button>
              <Button variant="ghost" onClick={() => setScale(s => Math.max(s - 0.2, 0.5))} className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-accent/20 hover:text-accent">
                  <ZoomOut className="h-6 w-6" />
              </Button>
                <Button variant="ghost" onClick={resetZoom} className="rounded-full h-12 w-12 p-0 text-muted-foreground hover:bg-accent/20 hover:text-accent">
                  <SearchX className="h-6 w-6" />
              </Button>
          </div>
      )}
    </div>
  );
}
