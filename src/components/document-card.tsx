
import Link from 'next/link';
import Image from 'next/image';
import type { FirestoreDocument } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';

interface DocumentCardProps {
  document: FirestoreDocument & { id: string };
}

export function DocumentCard({ document }: DocumentCardProps) {
    const getBadgeVariant = (docType: string) => {
    switch (docType) {
      case 'PDF':
      case 'Exam Paper':
      case 'Notes':
        return 'destructive';
      case 'PPT':
      case 'Word':
        return 'default';
      case 'Image':
        return 'secondary';
      default:
        return 'outline';
    }
  };

  const getBadgeClass = (docType: string) => {
    switch(docType) {
        case 'PPT': return 'bg-orange-500 text-white';
        case 'Word': return 'bg-blue-500 text-white';
        default: return '';
    }
  }


  return (
    <Link href={`/documents/${document.id}`} className="block group">
      <Card className="flex flex-col h-full bg-card hover:border-primary transition-all duration-300 transform motion-reduce:transform-none group-hover:-translate-y-1.5 group-hover:shadow-xl group-hover:shadow-primary/20">
        <CardHeader className="p-4">
          <div className="relative w-full h-48 mb-4 overflow-hidden rounded-lg">
            <Image
              src={document.thumbnailUrl || "https://placehold.co/400x300/F0F4F7/72BCD4/png?text=AcadeShare"}
              alt={document.title}
              fill
              className="rounded-lg object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={document.thumbnailHint}
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
             <div className="absolute top-2 right-2">
                <Badge 
                    variant={getBadgeVariant(document.documentType)} 
                    className={cn('shadow-lg', getBadgeClass(document.documentType))}
                >
                    {document.documentType}
                </Badge>
            </div>
          </div>
          <CardTitle className="text-lg font-semibold leading-tight h-12 overflow-hidden text-card-foreground group-hover:text-primary transition-colors">{document.title}</CardTitle>
          <CardDescription className="flex items-center justify-between text-sm pt-2 text-muted-foreground">
            <div className="flex items-center gap-2">
              <Avatar className="h-6 w-6">
                <AvatarImage src={document.uploader.avatarUrl} />
                <AvatarFallback>{document.uploader.name?.charAt(0)}</AvatarFallback>
              </Avatar>
              <span className="font-medium">{document.uploader.name}</span>
            </div>
            <span className="text-xs">{formatDistanceToNow(new Date(document.uploadDate), { addSuffix: true })}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-grow p-4 pt-0">
          <div className="flex flex-wrap gap-2">
            {document.course && <Badge variant="secondary">{document.course}</Badge>}
            {document.branch && <Badge variant="secondary">{document.branch}</Badge>}
            {document.subject && <Badge variant="secondary">{document.subject}</Badge>}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
