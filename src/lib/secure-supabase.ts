import { createClient } from '@supabase/supabase-js'
import { sanitizeHtml, checkRateLimit, validateUserPermission } from './security'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Secure document operations
export const secureDocumentOperations = {
  async getDocuments(limit: number = 20, offset: number = 0, userId?: string) {
    if (userId && !checkRateLimit(userId, 50, 60000)) {
      throw new Error('Rate limit exceeded')
    }
    
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1)
    
    if (error) throw error
    return data
  },

  async createDocument(document: any, userId: string) {
    if (!checkRateLimit(userId, 5, 300000)) { // 5 uploads per 5 minutes
      throw new Error('Upload rate limit exceeded')
    }
    
    // Sanitize inputs
    const sanitizedDocument = {
      ...document,
      title: sanitizeHtml(document.title),
      description: sanitizeHtml(document.description),
      uploader_id: userId // Ensure user can only upload as themselves
    }
    
    const { data, error } = await supabase
      .from('documents')
      .insert([sanitizedDocument])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async updateDocument(id: string, updates: any, userId: string) {
    // Check if user owns the document
    const { data: existing } = await supabase
      .from('documents')
      .select('uploader_id')
      .eq('id', id)
      .single()
    
    if (!existing || !validateUserPermission(userId, existing.uploader_id)) {
      throw new Error('Unauthorized')
    }
    
    const sanitizedUpdates = {
      ...updates,
      title: updates.title ? sanitizeHtml(updates.title) : undefined,
      description: updates.description ? sanitizeHtml(updates.description) : undefined
    }
    
    const { data, error } = await supabase
      .from('documents')
      .update(sanitizedUpdates)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async deleteDocument(id: string, userId: string) {
    // Check if user owns the document
    const { data: existing } = await supabase
      .from('documents')
      .select('uploader_id')
      .eq('id', id)
      .single()
    
    if (!existing || !validateUserPermission(userId, existing.uploader_id)) {
      throw new Error('Unauthorized')
    }
    
    const { error } = await supabase
      .from('documents')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  }
}

// Secure comment operations
export const secureCommentOperations = {
  async createComment(comment: any, userId: string) {
    if (!checkRateLimit(userId, 10, 60000)) { // 10 comments per minute
      throw new Error('Comment rate limit exceeded')
    }
    
    const sanitizedComment = {
      ...comment,
      content: sanitizeHtml(comment.content),
      user_id: userId // Ensure user can only comment as themselves
    }
    
    const { data, error } = await supabase
      .from('comments')
      .insert([sanitizedComment])
      .select()
      .single()
    
    if (error) throw error
    return data
  },

  async deleteComment(id: string, userId: string) {
    // Check if user owns the comment
    const { data: existing } = await supabase
      .from('comments')
      .select('user_id')
      .eq('id', id)
      .single()
    
    if (!existing || !validateUserPermission(userId, existing.user_id)) {
      throw new Error('Unauthorized')
    }
    
    const { error } = await supabase
      .from('comments')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  }
}