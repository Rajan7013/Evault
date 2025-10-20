import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      documents: {
        Row: {
          id: string
          title: string
          description: string
          file_url: string
          file_type: string
          course: string
          branch: string
          subject: string
          regulation: string
          year: string
          semester: string
          tags: string[]
          uploader_id: string
          uploader_name: string
          uploader_avatar: string | null
          created_at: string
          updated_at: string
          likes: number
          loves: number
          happy: number
          shared: number
          views: number
          downloads: number
        }
        Insert: {
          id?: string
          title: string
          description: string
          file_url: string
          file_type: string
          course: string
          branch: string
          subject: string
          regulation: string
          year: string
          semester: string
          tags: string[]
          uploader_id: string
          uploader_name: string
          uploader_avatar?: string | null
          created_at?: string
          updated_at?: string
          likes?: number
          loves?: number
          happy?: number
          shared?: number
          views?: number
          downloads?: number
        }
        Update: {
          id?: string
          title?: string
          description?: string
          file_url?: string
          file_type?: string
          course?: string
          branch?: string
          subject?: string
          regulation?: string
          year?: string
          semester?: string
          tags?: string[]
          uploader_id?: string
          uploader_name?: string
          uploader_avatar?: string | null
          created_at?: string
          updated_at?: string
          likes?: number
          loves?: number
          happy?: number
          shared?: number
          views?: number
          downloads?: number
        }
      }
      comments: {
        Row: {
          id: string
          document_id: string
          user_id: string
          user_name: string
          user_avatar: string | null
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          document_id: string
          user_id: string
          user_name: string
          user_avatar?: string | null
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          document_id?: string
          user_id?: string
          user_name?: string
          user_avatar?: string | null
          content?: string
          created_at?: string
        }
      }
    }
  }
}