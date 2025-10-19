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
    <Link href={`/documents/${document.id}`} className="block group">
      <Card className="hover:shadow-2xl transition-all duration-300 flex flex-col h-full transform group-hover:-translate-y-2 motion-reduce:transform-none bg-card/80 backdrop-blur-sm">
        <CardHeader className="p-4">
          <div className="relative w-full h-48 mb-4 overflow-hidden rounded-lg">
            <Image
              src={document.thumbnailUrl}
              alt={document.title}
              fill
              className="rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={document.thumbnailHint}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
             <div className="absolute top-2 right-2">
                <Badge variant={
                    document.documentType === 'PDF' ? 'destructive' :
                    document.documentType === 'PPT' ? 'default' :
                    document.documentType === 'Word' ? 'default' :
                    document.documentType === 'Image' ? 'secondary' :
                    'outline'
                } className={
                    document.documentType === 'PPT' ? 'bg-orange-500 text-white' :
                    document.documentType === 'Word' ? 'bg-blue-500 text-white' : ''
                }>{document.documentType}</Badge>
            </div>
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
        <CardContent className="flex-grow p-4 pt-0">
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary">{document.course}</Badge>
            <Badge variant="secondary">{document.branch}</Badge>
            <Badge variant="secondary">{document.subject}</Badge>
          </div>
        </CardContent>
        <CardFooter className="flex justify-between text-xs text-muted-foreground p-4">
          <div className="flex items-center gap-1 hover:text-primary transition-colors">
            <Eye className="h-4 w-4" />
            <span>{document.views}</span>
          </div>
          <div className="flex items-center gap-1 hover:text-primary transition-colors">
            <Download className="h-4 w-4" />
            <span>{document.downloads}</span>
          </div>
          <div className="flex items-center gap-1 hover:text-primary transition-colors">
            <ThumbsUp className="h-4 w-4" />
            <span>{document.likes}</span>
          </div>
          <div className="flex items-center gap-1 hover:text-primary transition-colors">
            <MessageSquare className="h-4 w-4" />
            <span>{document.comments.length}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
