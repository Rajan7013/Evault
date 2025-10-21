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
  Archive,
  Volume2
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface DocumentViewProps {
  document: Document & { comments?: Comment[] };
  onClose?: () => void;
}

import DocumentViewer from './DocumentViewer';

// Document viewer component wrapper
const DocumentViewerWrapper = ({ document }: { document: Document }) => {
  const fileName = document.title + '.' + (document.file_url.split('.').pop() || 'pdf');
  
  return (
    <DocumentViewer 
      fileUrl={document.file_url} 
      fileName={fileName}
    />
  );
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
      
      // Create download link and trigger download
      const link = document.createElement('a');
      link.href = document.file_url;
      link.download = document.title;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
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
    
    // Validate comment length and content
    if (newComment.length > 500) {
      toast({
        variant: 'destructive',
        title: 'Comment too long',
        description: 'Comments must be under 500 characters.',
      });
      return;
    }

    setIsCommenting(true);
    try {
      const comment = await createComment({
        document_id: document.id,
        user_id: user.id, // This will be validated server-side
        user_name: (user.user_metadata?.display_name || user.email || 'Anonymous').substring(0, 50),
        user_avatar: `https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(user.user_metadata?.display_name || user.email || '')}`,
        content: newComment.trim().replace(/<[^>]*>/g, ''), // Strip HTML
      }, user.id); // Pass user ID for server validation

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
          // Silently handle initialization errors
        }
      }
    };
    initializeViewer();
  }, [document.id, user]);

  const [showComments, setShowComments] = useState(false);

  return (
    <>
      {/* Full Screen Document Viewer - Pure viewing area */}
      <div className="fixed inset-0 z-50 bg-white overflow-hidden">
        <DocumentViewerWrapper document={document} />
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