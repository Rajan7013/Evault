'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { AppLayout } from '@/components/app-layout';
import { getDocument } from '@/lib/documents';
import { Document } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  ArrowLeft, 
  Eye, 
  Download, 
  Calendar, 
  User, 
  BookOpen, 
  GraduationCap,
  FileText,
  Hash,
  Clock,
  Tag,
  ThumbsUp,
  Heart,
  Smile,
  Share2
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export default function DocumentInfoPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id as string;
  
  if (!id) {
    router.push('/documents');
    return null;
  }
  const [document, setDocument] = useState<Document | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadDocument() {
      try {
        const docData = await getDocument(id);
        setDocument(docData);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadDocument();
  }, [id]);

  if (loading) {
    return (
      <AppLayout>
        <div className="max-w-4xl mx-auto space-y-4">
          <Skeleton className="h-10 w-48" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-64" />
            <Skeleton className="h-64" />
          </div>
        </div>
      </AppLayout>
    );
  }

  if (error || !document) {
    return (
      <AppLayout>
        <div className="text-center py-12">
          <h1 className="text-2xl font-bold mb-4">Document Not Found</h1>
          <p className="text-muted-foreground mb-6">{error || 'This document may have been moved or deleted.'}</p>
          <Button onClick={() => router.back()}>Go Back</Button>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-4">
          <Button variant="ghost" size="sm" onClick={() => router.back()}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          <h1 className="text-xl font-bold">Document Information</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Basic Information */}
          <Card className="bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 dark:from-gray-800 dark:via-purple-900/30 dark:to-blue-900/30 shadow-xl shadow-purple-500/10 border border-purple-200/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <CardHeader className="pb-3 bg-gradient-to-r from-purple-500 to-blue-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-base">
                <FileText className="h-4 w-4" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Title</label>
                <p className="text-sm">{document.title}</p>
              </div>
              
              <div>
                <label className="text-xs font-medium text-muted-foreground">Description</label>
                <p className="text-sm">{document.description}</p>
              </div>
              
              <div>
                <label className="text-xs font-medium text-muted-foreground">File Type</label>
                <Badge variant="secondary" className="ml-2 text-xs">{document.file_type}</Badge>
              </div>
              
              <div>
                <label className="text-xs font-medium text-muted-foreground">Uploaded</label>
                <p className="text-sm flex items-center gap-2">
                  <Calendar className="h-3 w-3" />
                  {formatDistanceToNow(new Date(document.created_at), { addSuffix: true })}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Academic Information */}
          <Card className="bg-gradient-to-br from-white via-green-50/30 to-emerald-50/30 dark:from-gray-800 dark:via-green-900/30 dark:to-emerald-900/30 shadow-xl shadow-green-500/10 border border-green-200/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <CardHeader className="pb-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-base">
                <GraduationCap className="h-4 w-4" />
                Academic Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pt-0">
              <div>
                <label className="text-xs font-medium text-muted-foreground">Course</label>
                <Badge variant="default" className="ml-2 text-xs">{document.course}</Badge>
              </div>
              
              <div>
                <label className="text-xs font-medium text-muted-foreground">Branch</label>
                <p className="text-sm">{document.branch}</p>
              </div>
              
              <div>
                <label className="text-xs font-medium text-muted-foreground">Subject</label>
                <p className="text-sm flex items-center gap-2">
                  <BookOpen className="h-3 w-3" />
                  {document.subject}
                </p>
              </div>
              
              <div>
                <label className="text-xs font-medium text-muted-foreground">Subject Code</label>
                <p className="text-sm flex items-center gap-2">
                  <Hash className="h-3 w-3" />
                  {document.subject_code}
                </p>
              </div>
              
              <div>
                <label className="text-xs font-medium text-muted-foreground">Year & Semester</label>
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-xs">{document.year}</Badge>
                  <Badge variant="outline" className="text-xs">{document.semester}</Badge>
                </div>
              </div>
              
              <div>
                <label className="text-xs font-medium text-muted-foreground">Regulation</label>
                <Badge variant="secondary" className="ml-2 text-xs">{document.regulation}</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Uploader Information */}
          <Card className="bg-gradient-to-br from-white via-orange-50/30 to-yellow-50/30 dark:from-gray-800 dark:via-orange-900/30 dark:to-yellow-900/30 shadow-xl shadow-orange-500/10 border border-orange-200/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <CardHeader className="pb-3 bg-gradient-to-r from-orange-500 to-yellow-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-base">
                <User className="h-4 w-4" />
                Uploader
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={document.uploader_avatar || ''} />
                  <AvatarFallback className="text-xs">{document.uploader_name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium">{document.uploader_name}</p>
                  <p className="text-xs text-muted-foreground">{document.uploader_id}@acadeshare.com</p>
                  <p className="text-xs text-muted-foreground">Document Contributor</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Statistics */}
          <Card className="bg-gradient-to-br from-white via-cyan-50/30 to-blue-50/30 dark:from-gray-800 dark:via-cyan-900/30 dark:to-blue-900/30 shadow-xl shadow-cyan-500/10 border border-cyan-200/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            <CardHeader className="pb-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-t-lg">
              <CardTitle className="flex items-center gap-2 text-base">
                <Eye className="h-4 w-4" />
                Statistics
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-lg font-bold">
                    <Eye className="h-4 w-4" />
                    {document.views}
                  </div>
                  <p className="text-xs text-muted-foreground">Views</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-lg font-bold">
                    <Download className="h-4 w-4" />
                    {document.downloads}
                  </div>
                  <p className="text-xs text-muted-foreground">Downloads</p>
                </div>
              </div>
              
              <div className="grid grid-cols-4 gap-1">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-sm font-semibold text-blue-600">
                    <ThumbsUp className="h-3 w-3" />
                    {document.likes}
                  </div>
                  <p className="text-xs text-muted-foreground">Likes</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-sm font-semibold text-red-600">
                    <Heart className="h-3 w-3" />
                    {document.loves}
                  </div>
                  <p className="text-xs text-muted-foreground">Loves</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-sm font-semibold text-yellow-600">
                    <Smile className="h-3 w-3" />
                    {document.happy}
                  </div>
                  <p className="text-xs text-muted-foreground">Happy</p>
                </div>
                
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-sm font-semibold text-green-600">
                    <Share2 className="h-3 w-3" />
                    {document.shared}
                  </div>
                  <p className="text-xs text-muted-foreground">Shared</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tags */}
        {document.tags && document.tags.length > 0 && (
          <Card className="mt-3">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-base">
                <Tag className="h-4 w-4" />
                Tags
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex flex-wrap gap-2">
                {document.tags.map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 mt-4">
          <Button asChild size="sm" className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <a href={`/documents/${document.id}`}>
              <Eye className="h-4 w-4 mr-2" />
              View Document
            </a>
          </Button>
          
          <Button variant="outline" asChild size="sm" className="border-green-500 text-green-600 hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-600 hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <a href={document.file_url} target="_blank" rel="noopener noreferrer">
              <Download className="h-4 w-4 mr-2" />
              Download
            </a>
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}