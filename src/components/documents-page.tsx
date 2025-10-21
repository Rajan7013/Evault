'use client';

import { useState, useMemo } from 'react';
import { DocumentCard } from './document-card';
import { useInfiniteDocuments } from '@/hooks/use-infinite-documents';
import { InfiniteScroll } from './infinite-scroll';
import { DocumentGridSkeleton, PageLoader } from './loading-states';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Search, Filter } from 'lucide-react';
import { Button } from './ui/button';

export function DocumentsPage() {
  const { 
    data, 
    isLoading, 
    isFetchingNextPage, 
    hasNextPage, 
    fetchNextPage 
  } = useInfiniteDocuments();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  
  const documents = useMemo(() => 
    data?.pages.flatMap(page => page) || [], 
    [data]
  );

  const filteredDocuments = (documents || []).filter(doc => {
    const matchesSearch = doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         doc.subject.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCourse = courseFilter === 'all' || doc.course === courseFilter;
    const matchesType = typeFilter === 'all' || doc.file_type === typeFilter;
    
    return matchesSearch && matchesCourse && matchesType;
  });

  const recentDocuments = filteredDocuments.slice(0, 12);
  const popularDocuments = [...filteredDocuments]
    .sort((a, b) => (b.views + b.downloads + b.likes) - (a.views + a.downloads + a.likes))
    .slice(0, 12);

  const uniqueCourses = [...new Set(documents.map(doc => doc.course))];
  const uniqueTypes = [...new Set(documents.map(doc => doc.file_type))];

  if (isLoading) {
    return <DocumentGridSkeleton count={12} />;
  }

  return (
    <div>
      <Tabs defaultValue="recent" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-2 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-800 dark:to-blue-800 shadow-lg">
          <TabsTrigger value="recent" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 transform hover:scale-105">Recent</TabsTrigger>
          <TabsTrigger value="popular" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 transform hover:scale-105">Popular</TabsTrigger>
        </TabsList>
        
        <TabsContent value="recent" className="mt-2">
          {recentDocuments.length > 0 ? (
            <InfiniteScroll
              hasNextPage={hasNextPage || false}
              isFetchingNextPage={isFetchingNextPage}
              fetchNextPage={fetchNextPage}
            >
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2">
                {recentDocuments.map((document) => (
                  <DocumentCard key={document.id} document={document} />
                ))}
              </div>
              {isFetchingNextPage && (
                <div className="mt-4">
                  <DocumentGridSkeleton count={4} />
                </div>
              )}
            </InfiniteScroll>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No documents found.</p>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="popular" className="mt-2">
          {popularDocuments.length > 0 ? (
            <InfiniteScroll
              hasNextPage={hasNextPage || false}
              isFetchingNextPage={isFetchingNextPage}
              fetchNextPage={fetchNextPage}
            >
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2">
                {popularDocuments.map((document) => (
                  <DocumentCard key={document.id} document={document} />
                ))}
              </div>
              {isFetchingNextPage && (
                <div className="mt-4">
                  <DocumentGridSkeleton count={4} />
                </div>
              )}
            </InfiniteScroll>
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No documents found.</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}