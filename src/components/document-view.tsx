'use client';

import { useState, useEffect } from 'react';
import { Document, Comment } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { useAuthContext } from '@/lib/auth-provider';
import { createComment, getUserReaction, handleUserReaction, trackDocumentView, trackDocumentDownload } from '@/lib/documents';
import { useToast } from '@/hooks/use-toast';
import { 
  ThumbsUp, 
  Heart, 
  Smile, 
  Share2, 
  Download, 
  Eye, 
  MessageCircle,
  ExternalLink,
  Loader2,
  X,
  FileText,
  Image as ImageIcon,
  File,
  Archive
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface DocumentViewProps {
  document: Document & { comments?: Comment[] };
  onClose?: () => void;
}

// Document viewer component for each type
const DocumentViewer = ({ document }: { document: Document }) => {
  const getFileExtension = (url: string) => {
    return url.split('.').pop()?.toLowerCase() || '';
  };

  const renderViewer = () => {
    const fileExt = getFileExtension(document.file_url);
    const docType = document.file_type.toLowerCase();

    // PDF Documents
    if (docType.includes('pdf') || fileExt === 'pdf') {
      return (
        <iframe
          src={`${document.file_url}#toolbar=1&navpanes=1&scrollbar=1&view=FitH`}
          className="w-full h-full border-0"
          title={document.title}
        />
      );
    }

    // Image Files
    if (docType.includes('image') || ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'svg'].includes(fileExt)) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-gray-100">
          <img
            src={document.file_url}
            alt={document.title}
            className="max-w-full max-h-full object-contain"
            style={{ imageRendering: 'high-quality' }}
          />
        </div>
      );
    }

    // Word Documents
    if (docType.includes('word') || ['doc', 'docx'].includes(fileExt)) {
      return (
        <iframe
          src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(document.file_url)}`}
          className="w-full h-full border-0"
          title={document.title}
        />
      );
    }

    // PowerPoint Presentations
    if (docType.includes('powerpoint') || docType.includes('presentation') || ['ppt', 'pptx'].includes(fileExt)) {
      return (
        <iframe
          src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(document.file_url)}`}
          className="w-full h-full border-0"
          title={document.title}
        />
      );
    }

    // Excel Spreadsheets
    if (docType.includes('excel') || docType.includes('spreadsheet') || ['xls', 'xlsx'].includes(fileExt)) {
      return (
        <iframe
          src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(document.file_url)}`}
          className="w-full h-full border-0"
          title={document.title}
        />
      );
    }

    // Text Files
    if (docType.includes('text') || ['txt', 'md', 'rtf'].includes(fileExt)) {
      return (
        <iframe
          src={document.file_url}
          className="w-full h-full border-0 bg-white"
          title={document.title}
        />
      );
    }

    // CSV Files
    if (docType.includes('csv') || fileExt === 'csv') {
      return (
        <iframe
          src={`https://view.officeapps.live.com/op/embed.aspx?src=${encodeURIComponent(document.file_url)}`}
          className="w-full h-full border-0"
          title={document.title}
        />
      );
    }

    // JSON Files
    if (docType.includes('json') || fileExt === 'json') {
      return (
        <iframe
          src={document.file_url}
          className="w-full h-full border-0 bg-gray-900 text-green-400"
          title={document.title}
        />
      );
    }

    // Default fallback for unsupported types
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-50">
        <div className="text-center space-y-6 p-8">
          <div className="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
            {docType.includes('archive') || docType.includes('zip') ? (
              <Archive className="h-12 w-12 text-gray-500" />
            ) : (
              <File className="h-12 w-12 text-gray-500" />
            )}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{document.title}</h3>
            <p className="text-gray-600 mb-4">Preview not available for this file type</p>
            <p className="text-sm text-gray-500 mb-6">
              File Type: {document.file_type}
            </p>
            <Button onClick={() => window.open(document.file_url, '_blank')} className="gap-2">
              <Download className="h-4 w-4" />
              Download to View
            </Button>
          </div>
        </div>
      </div>
    );
  };

  return renderViewer();
};

export function DocumentView({ document, onClose }: DocumentViewProps) {
  const [comments, setComments] = useState<Comment[]>(document.comments || []);
  const [newComment, setNewComment] = useState('');
  const [isCommenting, setIsCommenting] = useState(false);
  const [reactions, setReactions] = useState({
    likes: document.likes,
    loves: document.loves,
    happy: document.happy,
    shared: document.shared,
  });
  const [userReaction, setUserReaction] = useState<string | null>(null);
  const { user } = useAuthContext();
  const { toast } = useToast();

  const handleReaction = async (type: 'likes' | 'loves' | 'happy' | 'shared') => {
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
      
      setReactions({
        likes: result.likes,
        loves: result.loves,
        happy: result.happy,
        shared: result.shared,
      });
      
      setUserReaction(result.user_reaction);
      
      if (type === 'shared') {
        navigator.clipboard.writeText(window.location.href);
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

  const handleDownload = async () => {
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
      window.open(document.file_url, '_blank');
      toast({
        title: 'Download Started',
        description: 'Document download has been tracked.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Download Error',
        description: 'Failed to download document.',
      });
    }
  };

  const handleComment = async () => {
    if (!user || !newComment.trim()) return;

    setIsCommenting(true);
    try {
      const comment = await createComment({
        document_id: document.id,
        user_id: user.id,
        user_name: user.user_metadata?.display_name || user.email || 'Anonymous',
        user_avatar: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(user.user_metadata?.display_name || user.email || '')}`,
        content: newComment.trim(),
      });

      setComments(prev => [comment, ...prev]);
      setNewComment('');
      toast({
        title: 'Comment Added',
        description: 'Your comment has been posted.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to post comment.',
      });
    } finally {
      setIsCommenting(false);
    }
  };

  // Load user reaction and track view on mount
  useEffect(() => {
    const initializeViewer = async () => {
      if (user) {
        try {
          // Get user's existing reaction
          const reaction = await getUserReaction(document.id, user.id);
          setUserReaction(reaction);
          
          // Track view
          await trackDocumentView(document.id, user.id);
        } catch (error) {
          console.error('Failed to initialize viewer:', error);
        }
      }
    };
    initializeViewer();
  }, [document.id, user]);

  const [showComments, setShowComments] = useState(false);

  return (
    <>
      {/* Full Screen Document Viewer - Pure viewing area */}
      <div className="fixed inset-0 z-50 bg-black">
        <DocumentViewer document={document} />
      </div>
      
      {/* Control Bar - Outside viewing area at bottom */}
      <div className="fixed bottom-0 left-0 right-0 z-60 bg-white/95 backdrop-blur border-t shadow-lg">
        <div className="flex items-center justify-between px-4 py-3">
          {/* Document Info */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-gray-600" />
              <h1 className="font-semibold text-gray-900 truncate max-w-md">{document.title}</h1>
            </div>
            <Badge variant="secondary">{document.file_type}</Badge>
            <div className="flex items-center gap-1 text-sm text-gray-500">
              <Eye className="h-4 w-4" />
              {document.views}
            </div>
          </div>
          
          {/* Reaction Controls */}
          <div className="flex items-center gap-2">
            <Button 
              variant={userReaction === 'likes' ? 'default' : 'ghost'} 
              size="sm" 
              onClick={() => handleReaction('likes')}
              className={userReaction === 'likes' ? 'bg-blue-500 text-white' : ''}
            >
              <ThumbsUp className="h-4 w-4 mr-1" />
              {reactions.likes}
            </Button>
            
            <Button 
              variant={userReaction === 'loves' ? 'default' : 'ghost'} 
              size="sm" 
              onClick={() => handleReaction('loves')}
              className={userReaction === 'loves' ? 'bg-red-500 text-white' : ''}
            >
              <Heart className="h-4 w-4 mr-1" />
              {reactions.loves}
            </Button>
            
            <Button 
              variant={userReaction === 'happy' ? 'default' : 'ghost'} 
              size="sm" 
              onClick={() => handleReaction('happy')}
              className={userReaction === 'happy' ? 'bg-yellow-500 text-white' : ''}
            >
              <Smile className="h-4 w-4 mr-1" />
              {reactions.happy}
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => handleReaction('shared')}
            >
              <Share2 className="h-4 w-4 mr-1" />
              {reactions.shared}
            </Button>
            
            <Button variant="ghost" size="sm" onClick={handleDownload}>
              <Download className="h-4 w-4" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={() => setShowComments(!showComments)}
            >
              <MessageCircle className="h-4 w-4 mr-1" />
              {comments.length}
            </Button>
            
            {onClose && (
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Comments Panel - Slides from right */}
      {showComments && (
        <div className="fixed top-0 right-0 w-80 h-full bg-white shadow-xl z-70 flex flex-col">
          <div className="p-4 border-b flex items-center justify-between">
            <h3 className="font-semibold">Comments</h3>
            <Button variant="ghost" size="sm" onClick={() => setShowComments(false)}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
            {comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={comment.user_avatar || ''} />
                  <AvatarFallback className="text-xs">
                    {comment.user_name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium">{comment.user_name}</span>
                    <span className="text-xs text-gray-500">
                      {formatDistanceToNow(new Date(comment.created_at))} ago
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
          
          {user && (
            <div className="p-4 border-t">
              <div className="flex gap-2">
                <Textarea
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="flex-1 min-h-[60px] resize-none"
                />
                <Button 
                  onClick={handleComment} 
                  disabled={!newComment.trim() || isCommenting}
                  size="sm"
                >
                  {isCommenting ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Post'}
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}