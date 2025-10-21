import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { getDocuments, getDocument, createDocument, trackDocumentView, trackDocumentDownload } from '@/lib/documents'
import { Document } from '@/lib/types'

export function useDocuments(limit = 20, offset = 0) {
  return useQuery({
    queryKey: ['documents', limit, offset],
    queryFn: () => getDocuments(limit, offset),
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}

export function useDocument(id: string) {
  return useQuery({
    queryKey: ['document', id],
    queryFn: () => getDocument(id),
    enabled: !!id,
    staleTime: 10 * 60 * 1000, // 10 minutes
  })
}

export function useCreateDocument() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: (document: Omit<Document, 'id' | 'created_at' | 'updated_at'>) => 
      createDocument(document),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['documents'] })
    },
  })
}

export function useTrackView() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ documentId, userId }: { documentId: string; userId: string }) =>
      trackDocumentView(documentId, userId),
    onSuccess: (_, { documentId }) => {
      queryClient.invalidateQueries({ queryKey: ['document', documentId] })
    },
  })
}

export function useTrackDownload() {
  const queryClient = useQueryClient()
  
  return useMutation({
    mutationFn: ({ documentId, userId }: { documentId: string; userId: string }) =>
      trackDocumentDownload(documentId, userId),
    onSuccess: (_, { documentId }) => {
      queryClient.invalidateQueries({ queryKey: ['document', documentId] })
    },
  })
}