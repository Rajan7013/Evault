import Link from 'next/link';
import Image from 'next/image';
import type { Document } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Eye, Download, MessageSquare, ThumbsUp } from 'lucide-react';
import { Badge } from './ui/badge';

interface DocumentCardProps {
  document: Document;
}

export function DocumentCard({ document }: DocumentCardProps) {
  return (
    <Link href={`/documents/${document.id}`}>
      <Card className="hover:shadow-lg transition-shadow duration-300 flex flex-col h-full">
        <CardHeader>
          <div className="relative w-full h-40 mb-4">
            <Image
              src={document.thumbnailUrl}
              alt={document.title}
              fill
              className="rounded-md object-cover"
              data-ai-hint={document.thumbnailHint}
            />
          </div>
          <CardTitle className="text-lg font-headline leading-tight h-12 overflow-hidden">{document.title}</CardTitle>
          <CardDescription className="flex items-center gap-2 text-xs pt-2">
            <Avatar className="h-6 w-6">
              <AvatarImage src={document.uploader.avatarUrl} />
              <AvatarFallback>{document.uploader.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <span>{document.uploader.name}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow">
          <div className="flex flex-wrap gap-1">
            <Badge variant="secondary">{document.course}</Badge>
            <Badge variant="secondary">{document.branch}</Badge>
            <Badge variant="secondary">{document.subject}</Badge>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Eye className="h-3.5 w-3.5" />
            <span>{document.views}</span>
          </div>
          <div className="flex items-center gap-1">
            <Download className="h-3.5 w-3.5" />
            <span>{document.downloads}</span>
          </div>
          <div className="flex items-center gap-1">
            <ThumbsUp className="h-3.5 w-3.5" />
            <span>{document.likes}</span>
          </div>
          <div className="flex items-center gap-1">
            <MessageSquare className="h-3.5 w-3.5" />
            <span>{document.comments.length}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
