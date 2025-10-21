'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { Document } from '@/lib/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { formatDistanceToNow } from 'date-fns';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { ThumbsUp, Heart, Smile, Download, Eye, MessageCircle, ExternalLink, FileText, Star } from 'lucide-react';
import { useAuthContext } from '@/lib/auth-provider';
import { getUserReaction, handleUserReaction, trackDocumentDownload } from '@/lib/documents';
import { useToast } from '@/hooks/use-toast';
import { useFavorites } from '@/hooks/useFavorites';

interface DocumentCardProps {
  document: Document;
}

export function DocumentCard({ document: initialDocument }: DocumentCardProps) {
  const [document, setDocument] = useState(initialDocument);
  const [userReaction, setUserReaction] = useState<string | null>(null);
  const { user } = useAuthContext();
  const { toast } = useToast();
  const { isFavorite, toggleFavorite } = useFavorites();

  // Load user's existing reaction
  useEffect(() => {
    if (user) {
      getUserReaction(document.id, user.id)
        .then(setUserReaction)
        .catch(console.error);
    }
  }, [document.id, user]);

  const handleReaction = async (e: React.MouseEvent, type: 'likes' | 'loves' | 'happy' | 'shared') => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Login Required',
        description: 'Please log in to react to documents.',
      });
      return;
    }

    try {
      const result = await handleUserReaction(document.id, type, user.id);
      
      setDocument(prev => ({
        ...prev,
        likes: result.likes,
        loves: result.loves,
        happy: result.happy,
        shared: result.shared,
      }));
      
      setUserReaction(result.user_reaction);
      
      if (type === 'shared') {
        navigator.clipboard.writeText(`${window.location.origin}/documents/${document.id}`);
        toast({
          title: 'Link Copied',
          description: 'Document link copied to clipboard.',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to update reaction.',
      });
    }
  };

  const handleDownload = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Login Required',
        description: 'Please log in to download documents.',
      });
      return;
    }

    try {
      await trackDocumentDownload(document.id, user.id);
      setDocument(prev => ({ ...prev, downloads: prev.downloads + 1 }));
      
      // Force download to local device
      const response = await fetch(document.file_url);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      
      const link = window.document.createElement('a');
      link.href = url;
      link.download = `${document.title}.${document.file_type.includes('PDF') ? 'pdf' : document.file_type.includes('Word') ? 'docx' : document.file_type.includes('PowerPoint') ? 'pptx' : document.file_type.includes('Excel') ? 'xlsx' : 'file'}`;
      window.document.body.appendChild(link);
      link.click();
      window.document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      toast({
        title: '📥 Download Complete',
        description: 'File saved to your device!',
      });
    } catch (error) {
      console.error('Download error:', error);
      toast({
        variant: 'destructive',
        title: 'Download Failed',
        description: 'Could not download file. Please try again.',
      });
    }
  };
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

  const getFileTypeIcon = (fileType: string) => {
    const iconMap: { [key: string]: string } = {
      'PDF Document': '📄',
      'Word Document': '📝', 
      'PowerPoint Presentation': '📊',
      'Excel Spreadsheet': '📈',
      'Image File': '🖼️',
      'Exam Paper': '📋',
      'Lab Material': '🧪',
      'Assignment': '📚',
      'Project Report': '📖',
      'Certificate': '🏆',
      'Notes': '📓',
      'Syllabus': '📜',
      'Question Bank': '❓',
      'Reference Material': '📑',
      'CSV File': '📊',
      'JSON File': '🔧',
      'ZIP Archive': '📦',
      'Text File': '📄'
    };
    return iconMap[fileType] || '📄';
  };

  const getBadgeClass = (docType: string) => {
    const colorMap: { [key: string]: string } = {
      'PDF Document': 'bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg shadow-red-500/50',
      'Word Document': 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/50',
      'PowerPoint Presentation': 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg shadow-orange-500/50',
      'Excel Spreadsheet': 'bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg shadow-green-500/50',
      'Image File': 'bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/50',
      'Exam Paper': 'bg-gradient-to-r from-yellow-500 to-yellow-600 text-white shadow-lg shadow-yellow-500/50',
      'Lab Material': 'bg-gradient-to-r from-teal-500 to-teal-600 text-white shadow-lg shadow-teal-500/50',
      'Assignment': 'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-lg shadow-indigo-500/50',
      'Project Report': 'bg-gradient-to-r from-pink-500 to-pink-600 text-white shadow-lg shadow-pink-500/50',
      'Certificate': 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-lg shadow-amber-500/50',
      'Notes': 'bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-lg shadow-cyan-500/50',
      'Syllabus': 'bg-gradient-to-r from-violet-500 to-violet-600 text-white shadow-lg shadow-violet-500/50',
      'Question Bank': 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-lg shadow-rose-500/50',
      'Reference Material': 'bg-gradient-to-r from-emerald-500 to-emerald-600 text-white shadow-lg shadow-emerald-500/50',
      'CSV File': 'bg-gradient-to-r from-lime-500 to-lime-600 text-white shadow-lg shadow-lime-500/50',
      'JSON File': 'bg-gradient-to-r from-slate-500 to-slate-600 text-white shadow-lg shadow-slate-500/50',
      'ZIP Archive': 'bg-gradient-to-r from-stone-500 to-stone-600 text-white shadow-lg shadow-stone-500/50',
      'Text File': 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/50'
    };
    return colorMap[docType] || 'bg-gradient-to-r from-gray-500 to-gray-600 text-white shadow-lg shadow-gray-500/50';
  };


  return (
    <Card className="w-full bg-gradient-to-br from-white via-purple-50/50 to-blue-50/50 dark:from-gray-900 dark:via-purple-900/30 dark:to-blue-900/30 hover:shadow-2xl hover:shadow-rainbow/30 transition-all duration-700 transform hover:scale-110 hover:-translate-y-3 hover:rotate-2 border-2 border-gradient-to-r from-purple-300 via-pink-300 to-blue-300 dark:from-purple-600 dark:via-pink-600 dark:to-blue-600 hover:border-rainbow animate-pulse-slow group cursor-pointer backdrop-blur-sm">
      <div className="p-1.5 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-200/40 via-pink-200/40 to-blue-200/40 dark:from-purple-800/30 dark:via-pink-800/30 dark:to-blue-800/30 rounded-lg pointer-events-none animate-gradient-shift" />
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 rounded-lg blur opacity-20 group-hover:opacity-60 transition-opacity duration-500 animate-gradient-x" />
        <div className="relative w-full h-16 mb-1 overflow-hidden rounded-lg shadow-2xl hover:shadow-rainbow transition-all duration-500 group-hover:shadow-3xl z-10">
          <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-500 via-blue-500 to-cyan-500 animate-gradient-xy" />
          <div className="absolute inset-0.5 bg-gradient-to-br from-white via-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
            <div className="text-3xl font-bold animate-pulse group-hover:animate-bounce group-hover:scale-125 transition-all duration-500">
              {getFileTypeIcon(document.file_type)}
            </div>
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-rainbow/20 group-hover:from-black/10" />
          <div className="absolute top-0.5 right-0.5 z-20">
            <Badge className={cn('text-xs px-1 py-0 h-4 animate-bounce-slow border-2 border-white/50 font-bold', getBadgeClass(document.file_type))}>
              {document.file_type.split(' ')[0].slice(0, 3).toUpperCase()}
            </Badge>
          </div>
        </div>
        
        <h3 className="text-xs font-bold leading-tight line-clamp-2 mb-1 h-6 relative z-10 text-gray-900 dark:text-gray-100 group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-all duration-500 drop-shadow-sm">
          {document.title}
        </h3>
        
        <div className="mb-1">
          <div className="flex items-center gap-1 mb-0.5">
            <Avatar className="h-2.5 w-2.5 ring-2 ring-gradient-to-r from-pink-400 to-purple-500 ring-offset-1 hover:ring-4 transition-all duration-300 animate-pulse-ring">
              <AvatarImage src={document.uploader_avatar || ''} className="animate-spin-slow" />
              <AvatarFallback className="text-xs bg-gradient-to-r from-purple-400 to-blue-500 text-white font-bold">{document.uploader_name?.charAt(0) || 'U'}</AvatarFallback>
            </Avatar>
            <span className="text-xs text-gray-700 dark:text-gray-200 truncate font-semibold group-hover:text-purple-700 dark:group-hover:text-purple-300 transition-all duration-300 drop-shadow-sm">{document.uploader_name}</span>
          </div>
          <div className="flex gap-0.5 relative z-10">
            <Link href={`/documents/${document.id}`}>
              <Button variant="outline" size="sm" className="h-4 px-1.5 text-xs bg-gradient-to-r from-emerald-400 via-blue-500 to-purple-600 text-white border-0 hover:from-emerald-500 hover:via-blue-600 hover:to-purple-700 shadow-xl hover:shadow-2xl hover:shadow-blue-500/50 transition-all duration-500 transform hover:scale-125 hover:rotate-3 active:scale-95 animate-gradient-x">
                ✨ View
              </Button>
            </Link>
            <Link href={`/documents/${document.id}/info`}>
              <Button variant="ghost" size="sm" className="h-4 px-1.5 text-xs text-purple-600 hover:text-white hover:bg-gradient-to-r hover:from-pink-500 hover:via-purple-500 hover:to-blue-500 transition-all duration-500 transform hover:scale-125 hover:-rotate-3 active:scale-95 shadow-lg hover:shadow-xl hover:shadow-purple-500/50">
                📋 Info
              </Button>
            </Link>
          </div>
        </div>
        
        <div className="flex gap-0.5 mb-1 relative z-10">
          <Badge className="text-xs px-0.5 py-0 h-3 bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg animate-pulse hover:animate-bounce font-bold">{document.course}</Badge>
          <Badge className="text-xs px-0.5 py-0 h-3 bg-gradient-to-r from-blue-500 to-cyan-500 text-white shadow-lg animate-pulse-slow hover:animate-wiggle font-bold">{document.year}</Badge>
        </div>
        
        {/* Ultra Compact Reactions */}
        <div className="flex items-center justify-between mb-0.5 relative z-10">
          <div className="flex items-center gap-0.5">
            <Button
              variant="ghost"
              size="sm"
              className={`h-4 px-0.5 transition-all duration-500 transform hover:scale-125 hover:rotate-12 active:scale-75 active:rotate-0 ${userReaction === 'likes' ? 'bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 text-white shadow-2xl shadow-blue-500/70 animate-pulse-glow border-2 border-white/50' : 'hover:bg-gradient-to-r hover:from-blue-200 hover:to-indigo-300 hover:text-blue-700 hover:shadow-xl hover:shadow-blue-400/50'}`}
              onClick={(e) => handleReaction(e, 'likes')}
            >
              <ThumbsUp className={`h-2 w-2 ${userReaction === 'likes' ? 'animate-bounce' : 'hover:animate-wiggle'}`} />
              <span className="text-xs ml-0.5 font-bold">{document.likes}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className={`h-4 px-0.5 transition-all duration-500 transform hover:scale-125 hover:-rotate-12 active:scale-75 active:rotate-0 ${userReaction === 'loves' ? 'bg-gradient-to-r from-red-400 via-pink-500 to-rose-600 text-white shadow-2xl shadow-red-500/70 animate-pulse-glow border-2 border-white/50' : 'hover:bg-gradient-to-r hover:from-red-200 hover:to-pink-300 hover:text-red-700 hover:shadow-xl hover:shadow-red-400/50'}`}
              onClick={(e) => handleReaction(e, 'loves')}
            >
              <Heart className={`h-2 w-2 ${userReaction === 'loves' ? 'animate-pulse' : 'hover:animate-ping'}`} />
              <span className="text-xs ml-0.5 font-bold">{document.loves}</span>
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className={`h-4 px-0.5 transition-all duration-500 transform hover:scale-125 hover:rotate-12 active:scale-75 active:rotate-0 ${isFavorite(document.id) ? 'bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 text-white shadow-2xl shadow-yellow-500/70 animate-pulse-glow border-2 border-white/50' : 'hover:bg-gradient-to-r hover:from-yellow-200 hover:to-orange-300 hover:text-yellow-700 hover:shadow-xl hover:shadow-yellow-400/50'}`}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                toggleFavorite(document.id);
              }}
            >
              <Star className={`h-2 w-2 ${isFavorite(document.id) ? 'animate-bounce fill-current' : 'hover:animate-spin'}`} />
            </Button>
          </div>
          
          <Button
            variant="ghost"
            size="sm"
            className="h-4 px-0.5 hover:bg-gradient-to-r hover:from-green-200 hover:to-emerald-300 hover:text-green-700 hover:shadow-xl hover:shadow-green-400/50 transition-all duration-500 transform hover:scale-125 hover:-rotate-6 active:scale-75 active:rotate-0"
            onClick={handleDownload}
          >
            <Download className="h-2 w-2 hover:animate-bounce" />
            <span className="text-xs ml-0.5 font-bold">{document.downloads}</span>
          </Button>
        </div>
        
        {/* Micro Stats */}
        <div className="flex items-center justify-between text-xs relative z-10">
          <div className="flex items-center gap-1">
            <span className="flex items-center gap-0.5 text-purple-700 dark:text-purple-300 font-bold transition-all duration-300 drop-shadow-sm">
              <Eye className="h-2 w-2 animate-blink" />
              {document.views}
            </span>
            <span className="flex items-center gap-0.5 text-green-700 dark:text-green-300 font-bold transition-all duration-300 drop-shadow-sm">
              <MessageCircle className="h-2 w-2 animate-pulse" />
              0
            </span>
          </div>
          <span className="text-xs text-gray-600 dark:text-gray-300 font-semibold animate-fade drop-shadow-sm">{formatDistanceToNow(new Date(document.created_at), { addSuffix: true }).replace(' ago', '').slice(0, 3)}</span>
        </div>
      </div>
    </Card>
  );
}
