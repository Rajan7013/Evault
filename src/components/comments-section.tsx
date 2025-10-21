'use client'

import { useState, useEffect } from 'react'
import { useAuthContext } from '@/lib/auth-provider'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ButtonLoader } from '@/components/loading-states'
import { MessageCircle, Send } from 'lucide-react'

interface Comment {
  id: string
  content: string
  created_at: string
  user_id: string
  user_name: string
  user_avatar: string
}

interface CommentsSectionProps {
  documentId: string
}

export function CommentsSection({ documentId }: CommentsSectionProps) {
  const { user } = useAuthContext()
  const [comments, setComments] = useState<Comment[]>([])
  const [newComment, setNewComment] = useState('')
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetchComments()
  }, [documentId])

  const fetchComments = async () => {
    try {
      const { data, error } = await supabase
        .from('comments')
        .select('*')
        .eq('document_id', documentId)
        .order('created_at', { ascending: false })

      if (error) throw error
      setComments(data || [])
    } catch (error) {
      console.error('Error fetching comments:', error)
    } finally {
      setLoading(false)
    }
  }

  const submitComment = async () => {
    if (!user || !newComment.trim()) return
    
    // Client-side validation
    if (newComment.length > 500) {
      console.error('Comment too long')
      return
    }

    setSubmitting(true)
    try {
      // Sanitize input
      const sanitizedContent = newComment.trim().replace(/<[^>]*>/g, '')
      
      const { data, error } = await supabase
        .from('comments')
        .insert({
          document_id: documentId,
          user_id: user.id, // This will be validated by RLS
          user_name: (user.user_metadata?.full_name || user.email?.split('@')[0] || 'Anonymous').substring(0, 50),
          user_avatar: user.user_metadata?.avatar_url || '',
          content: sanitizedContent
        })
        .select()
        .single()

      if (error) throw error

      setComments([data, ...comments])
      setNewComment('')
    } catch (error) {
      console.error('Error submitting comment:', error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="animate-pulse flex space-x-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
            <div className="flex-1 space-y-2">
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
              <div className="h-16 bg-gray-200 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <MessageCircle className="h-5 w-5" />
        <h3 className="text-lg font-semibold">
          Comments ({comments.length})
        </h3>
      </div>

      {user && (
        <div className="space-y-3">
          <Textarea
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            className="min-h-[80px]"
          />
          <Button
            onClick={submitComment}
            disabled={!newComment.trim() || submitting}
            className="flex items-center gap-2"
          >
            {submitting ? <ButtonLoader /> : <Send className="h-4 w-4" />}
            {submitting ? 'Posting...' : 'Post Comment'}
          </Button>
        </div>
      )}

      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex space-x-3 p-4 bg-gray-50 rounded-lg">
              <Avatar className="h-8 w-8">
                <AvatarImage src={comment.user_avatar} />
                <AvatarFallback>
                  {comment.user_name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-sm">{comment.user_name}</span>
                  <span className="text-xs text-gray-500">
                    {new Date(comment.created_at).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-700">{comment.content}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}