'use client'

import { useState, useEffect } from 'react'
import { useAuthContext } from '@/lib/auth-provider'
import { supabase } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Heart, ThumbsUp, Smile, Share2 } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ReactionsBarProps {
  documentId: string
  initialCounts: {
    likes: number
    loves: number
    happy: number
    shared: number
  }
}

type ReactionType = 'likes' | 'loves' | 'happy'

export function ReactionsBar({ documentId, initialCounts }: ReactionsBarProps) {
  const { user } = useAuthContext()
  const [counts, setCounts] = useState(initialCounts)
  const [userReaction, setUserReaction] = useState<ReactionType | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      fetchUserReaction()
    }
  }, [user, documentId])

  const fetchUserReaction = async () => {
    try {
      const { data, error } = await supabase
        .from('user_reactions')
        .select('reaction_type')
        .eq('document_id', documentId)
        .eq('user_id', user?.id)
        .single()

      if (data) {
        setUserReaction(data.reaction_type as ReactionType)
      }
    } catch (error) {
      // No existing reaction
    }
  }

  const handleReaction = async (reactionType: ReactionType) => {
    if (!user || loading) return

    setLoading(true)
    try {
      if (userReaction === reactionType) {
        // Remove reaction
        await supabase
          .from('user_reactions')
          .delete()
          .eq('document_id', documentId)
          .eq('user_id', user.id)

        // Update document count
        await supabase
          .from('documents')
          .update({ [reactionType]: Math.max(0, counts[reactionType] - 1) })
          .eq('id', documentId)

        setCounts(prev => ({ ...prev, [reactionType]: Math.max(0, prev[reactionType] - 1) }))
        setUserReaction(null)
      } else {
        // Add/update reaction
        await supabase
          .from('user_reactions')
          .upsert({
            document_id: documentId,
            user_id: user.id,
            reaction_type: reactionType
          })

        // Update counts
        const newCounts = { ...counts }
        if (userReaction) {
          newCounts[userReaction] = Math.max(0, newCounts[userReaction] - 1)
        }
        newCounts[reactionType] = newCounts[reactionType] + 1

        // Update document counts
        await supabase
          .from('documents')
          .update(newCounts)
          .eq('id', documentId)

        setCounts(newCounts)
        setUserReaction(reactionType)
      }
    } catch (error) {
      console.error('Error updating reaction:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      
      // Update share count
      await supabase
        .from('documents')
        .update({ shared: counts.shared + 1 })
        .eq('id', documentId)

      setCounts(prev => ({ ...prev, shared: prev.shared + 1 }))
    } catch (error) {
      console.error('Error sharing:', error)
    }
  }

  const reactions = [
    {
      type: 'likes' as ReactionType,
      icon: ThumbsUp,
      label: 'Like',
      count: counts.likes,
      color: 'text-blue-600'
    },
    {
      type: 'loves' as ReactionType,
      icon: Heart,
      label: 'Love',
      count: counts.loves,
      color: 'text-red-600'
    },
    {
      type: 'happy' as ReactionType,
      icon: Smile,
      label: 'Happy',
      count: counts.happy,
      color: 'text-yellow-600'
    }
  ]

  return (
    <div className="flex items-center gap-2 p-4 bg-gray-50 rounded-lg">
      {reactions.map(({ type, icon: Icon, label, count, color }) => (
        <Button
          key={type}
          variant="ghost"
          size="sm"
          onClick={() => handleReaction(type)}
          disabled={!user || loading}
          className={cn(
            "flex items-center gap-1 transition-colors",
            userReaction === type && `${color} bg-white shadow-sm`
          )}
        >
          <Icon className={cn("h-4 w-4", userReaction === type && color)} />
          <span className="text-sm">{count}</span>
          <span className="text-xs hidden sm:inline">{label}</span>
        </Button>
      ))}
      
      <div className="ml-auto">
        <Button
          variant="ghost"
          size="sm"
          onClick={handleShare}
          className="flex items-center gap-1"
        >
          <Share2 className="h-4 w-4" />
          <span className="text-sm">{counts.shared}</span>
          <span className="text-xs hidden sm:inline">Share</span>
        </Button>
      </div>
    </div>
  )
}