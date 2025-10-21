import { supabase } from './supabase'
import { Document, Comment } from './types'

export async function getDocuments(limit = 20, offset = 0) {
  const { data, error } = await supabase
    .from('documents')
    .select('*')
    .order('created_at', { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) throw error
  return data as Document[]
}

export async function getDocument(id: string) {
  const { data, error } = await supabase
    .from('documents')
    .select('*')
    .eq('id', id)
    .single()

  if (error) throw error
  return data as Document
}

export async function createDocument(document: Omit<Document, 'id' | 'created_at' | 'updated_at'>) {
  const { data, error } = await supabase
    .from('documents')
    .insert([document])
    .select()
    .single()

  if (error) throw error
  return data as Document
}

export async function updateDocument(id: string, updates: Partial<Document>, userId: string) {
  // Check ownership first
  const { data: existing } = await supabase
    .from('documents')
    .select('uploader_id')
    .eq('id', id)
    .single()
  
  if (!existing || existing.uploader_id !== userId) {
    throw new Error('Unauthorized: You can only update your own documents')
  }
  
  const { data, error } = await supabase
    .from('documents')
    .update(updates)
    .eq('id', id)
    .eq('uploader_id', userId) // Double check
    .select()
    .single()

  if (error) throw error
  return data as Document
}

export async function getUserReaction(documentId: string, userId: string) {
  const { data, error } = await supabase
    .from('user_reactions')
    .select('reaction_type')
    .eq('document_id', documentId)
    .eq('user_id', userId)
    .single()

  if (error && error.code !== 'PGRST116') throw error
  return data?.reaction_type || null
}

export async function handleUserReaction(documentId: string, reactionType: string, userId: string) {
  const { data, error } = await supabase.rpc('handle_user_reaction', {
    p_document_id: documentId,
    p_reaction_type: reactionType,
    p_user_id: userId
  })

  if (error) throw error
  return data
}

export async function trackDocumentView(documentId: string, userId: string) {
  try {
    // Try to use the RPC function first
    const { error: rpcError } = await supabase.rpc('track_document_view', {
      p_document_id: documentId,
      p_user_id: userId
    })
    
    if (rpcError) {
      // Fallback: get current views and increment
      const { data: currentDoc } = await supabase
        .from('documents')
        .select('views')
        .eq('id', documentId)
        .single()
      
      const { error: updateError } = await supabase
        .from('documents')
        .update({ views: (currentDoc?.views || 0) + 1 })
        .eq('id', documentId)
      
      if (updateError) throw updateError
    }
  } catch (error) {
    // Silently handle errors without logging to avoid console spam
    // This prevents UI disruption while still allowing the app to function
  }
}

export async function trackDocumentDownload(documentId: string, userId: string) {
  try {
    // Update download count in database
    const { data: currentDoc } = await supabase
      .from('documents')
      .select('downloads')
      .eq('id', documentId)
      .single()
    
    const { error: updateError } = await supabase
      .from('documents')
      .update({ downloads: (currentDoc?.downloads || 0) + 1 })
      .eq('id', documentId)
    
    if (updateError) throw updateError
  } catch (error) {
    throw error
  }
}

export async function getComments(documentId: string) {
  const { data, error } = await supabase
    .from('comments')
    .select('*')
    .eq('document_id', documentId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data as Comment[]
}

export async function createComment(comment: Omit<Comment, 'id' | 'created_at'>, userId: string) {
  // Sanitize content and enforce user ID
  const sanitizedComment = {
    ...comment,
    user_id: userId, // Force correct user ID
    content: comment.content.replace(/<[^>]*>/g, '').substring(0, 500) // Remove HTML, limit length
  }
  
  const { data, error } = await supabase
    .from('comments')
    .insert([sanitizedComment])
    .select()
    .single()

  if (error) throw error
  return data as Comment
}

export async function uploadFile(file: File, path: string) {
  const { data, error } = await supabase.storage
    .from('documents')
    .upload(path, file)

  if (error) throw error
  
  const { data: { publicUrl } } = supabase.storage
    .from('documents')
    .getPublicUrl(path)

  return publicUrl
}

export async function getUserDocuments(userId: string): Promise<Document[]> {
  const { data, error } = await supabase
    .from('documents')
    .select('*')
    .eq('uploader_id', userId)
    .order('created_at', { ascending: false })
  
  if (error) throw error
  return data || []
}

export async function getHomeStats() {
  try {
    // Get total documents count
    const { count: totalDocs } = await supabase
      .from('documents')
      .select('*', { count: 'exact', head: true })
    
    // Get total views and downloads
    const { data: statsData } = await supabase
      .from('documents')
      .select('views, downloads')
    
    const totalViews = statsData?.reduce((sum, doc) => sum + (doc.views || 0), 0) || 0
    const totalDownloads = statsData?.reduce((sum, doc) => sum + (doc.downloads || 0), 0) || 0

    // Get unique users count
    const { data: usersData } = await supabase
      .from('documents')
      .select('uploader_id')
    
    const uniqueUsers = new Set(usersData?.map(doc => doc.uploader_id)).size

    return {
      totalDocuments: totalDocs || 0,
      totalViews,
      totalDownloads,
      activeUsers: uniqueUsers
    }
  } catch (error) {
    return {
      totalDocuments: 0,
      totalViews: 0,
      totalDownloads: 0,
      activeUsers: 0
    }
  }
}

export async function getTrendingDocuments(limit = 6) {
  try {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .order('views', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data as Document[]
  } catch (error) {
    return []
  }
}

export async function getRecentDocuments(limit = 8) {
  try {
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit)

    if (error) throw error
    return data as Document[]
  } catch (error) {
    return []
  }
}