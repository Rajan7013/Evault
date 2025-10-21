import { useInfiniteQuery } from '@tanstack/react-query'
import { getDocuments } from '@/lib/documents'

const DOCUMENTS_PER_PAGE = 12

export function useInfiniteDocuments() {
  return useInfiniteQuery({
    queryKey: ['documents-infinite'],
    queryFn: ({ pageParam = 0 }) => getDocuments(DOCUMENTS_PER_PAGE, pageParam * DOCUMENTS_PER_PAGE),
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.length === DOCUMENTS_PER_PAGE ? allPages.length : undefined
    },
    initialPageParam: 0,
    staleTime: 5 * 60 * 1000, // 5 minutes
  })
}