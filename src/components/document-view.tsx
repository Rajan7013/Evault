import type { Document } from '@/lib/types';
import Image from 'next/image';
import { format } from 'date-fns';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Textarea } from './ui/textarea';
import { ThumbsUp, Heart, Smile, Download, MessageSquare, Send } from 'lucide-react';

interface DocumentViewProps {
  document: Document;
}

export function DocumentView({ document }: DocumentViewProps) {
  return (
    <div className="grid lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
      <div className="lg:col-span-2 space-y-6">
        <Card>
            <CardHeader>
                <CardTitle className="font-headline text-3xl font-bold">{document.title}</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative aspect-video w-full rounded-lg overflow-hidden border">
                    <Image
                        src={document.thumbnailUrl}
                        alt={document.title}
                        fill
                        className="object-cover"
                        data-ai-hint={document.thumbnailHint}
                    />
                    <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <p className="text-white text-lg font-semibold">Document Preview</p>
                    </div>
                </div>
            </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <h2 className="font-headline text-xl font-semibold">Description</h2>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground">{document.description}</p>
            </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <h2 className="font-headline text-xl font-semibold flex items-center gap-2">
                    <MessageSquare className="w-5 h-5" />
                    Comments ({document.comments.length})
                </h2>
            </CardHeader>
            <CardContent>
                 <div className="flex gap-4">
                    <Avatar>
                    <AvatarImage src={document.uploader.avatarUrl} />
                    <AvatarFallback>{document.uploader.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="w-full">
                    <Textarea placeholder="Add a comment..." />
                    <Button className="mt-2 float-right" size="sm">
                        <Send className="mr-2 h-4 w-4" />
                        Post Comment
                    </Button>
                    </div>
                </div>
                <Separator className="my-6"/>
                <div className="space-y-6">
                    {document.comments.map((comment) => (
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
                    ))}
                </div>
            </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Uploader</CardTitle>
          </CardHeader>
          <CardContent className="flex items-center gap-4">
            <Avatar className="h-12 w-12">
              <AvatarImage src={document.uploader.avatarUrl} />
              <AvatarFallback>{document.uploader.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">{document.uploader.name}</p>
              <p className="text-sm text-muted-foreground">
                Uploaded on {format(new Date(document.uploadDate), 'MMM d, yyyy')}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
             <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Regulation</span>
                <span className="font-medium">{document.regulation}</span>
            </div>
            <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Course</span>
                <span className="font-medium">{document.course}</span>
            </div>
            <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Branch</span>
                <span className="font-medium">{document.branch}</span>
            </div>
             <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Year / Sem</span>
                <span className="font-medium">{document.year} / {document.semester}</span>
            </div>
             <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subject</span>
                <span className="font-medium">{document.subject} ({document.subjectCode})</span>
            </div>
          </CardContent>
        </Card>
        
        <Card>
            <CardHeader>
                <CardTitle>Reactions & Stats</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex justify-around items-center mb-4">
                    <Button variant="ghost" size="icon" className="flex flex-col h-auto gap-1 text-muted-foreground hover:text-primary">
                        <ThumbsUp className="w-6 h-6"/>
                        <span className="text-xs font-bold">{document.likes}</span>
                    </Button>
                    <Button variant="ghost" size="icon" className="flex flex-col h-auto gap-1 text-muted-foreground text-red-500 hover:text-red-400">
                        <Heart className="w-6 h-6"/>
                        <span className="text-xs font-bold">{document.hearts}</span>
                    </Button>
                    <Button variant="ghost" size="icon" className="flex flex-col h-auto gap-1 text-muted-foreground text-yellow-500 hover:text-yellow-400">
                        <Smile className="w-6 h-6"/>
                        <span className="text-xs font-bold">{document.smiles}</span>
                    </Button>
                </div>
                 <div className="flex justify-between text-sm py-2 border-t">
                    <span className="text-muted-foreground">Views</span>
                    <span className="font-medium">{document.views}</span>
                </div>
                <div className="flex justify-between text-sm py-2 border-t">
                    <span className="text-muted-foreground">Downloads</span>
                    <span className="font-medium">{document.downloads}</span>
                </div>
            </CardContent>
        </Card>

        <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
            <Download className="mr-2 h-4 w-4" />
            Download Document
        </Button>

        <div>
            <h3 className="font-headline text-lg font-semibold mb-2">Tags</h3>
            <div className="flex flex-wrap gap-2">
                {document.tags.map((tag) => (
                    <Badge key={tag} variant="secondary">{tag}</Badge>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}
