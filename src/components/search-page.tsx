'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { DocumentCard } from './document-card';
import { supabase } from '@/lib/supabase';
import { Document } from '@/lib/types';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { Search, Filter, X } from 'lucide-react';

export function SearchPage() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams?.get('q') || '';
  
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [uniqueValues, setUniqueValues] = useState({
    courses: [] as string[],
    branches: [] as string[],
    regulations: [] as string[],
    years: [] as string[],
    semesters: [] as string[],
  });
  
  const documentTypes = [
    'PDF Document',
    'Word Document',
    'PowerPoint Presentation',
    'Excel Spreadsheet',
    'Image File',
    'Exam Paper',
    'Lab Material',
    'Assignment',
    'Project Report',
    'Certificate',
    'Notes',
    'Syllabus',
    'Question Bank',
    'Reference Material',
    'CSV File',
    'JSON File',
    'ZIP Archive',
    'Text File',
    'Other'
  ];
  const [filters, setFilters] = useState({
    course: 'all',
    branch: 'all',
    subject: '',
    subjectCode: '',
    documentType: 'all',
    regulation: 'all',
    year: 'all',
    semester: 'all',
    uploader: '',
    tags: '',
  });

  useEffect(() => {
    loadUniqueValues();
    searchDocuments();
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      searchDocuments();
    }, 300); // Debounce search
    
    return () => clearTimeout(timeoutId);
  }, [searchQuery, filters]);

  const loadUniqueValues = async () => {
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('course, branch, regulation, file_type, year, semester');
      
      if (error) throw error;
      
      setUniqueValues({
        courses: [...new Set(data?.map(doc => doc.course) || [])],
        branches: [...new Set(data?.map(doc => doc.branch) || [])],
        regulations: [...new Set(data?.map(doc => doc.regulation) || [])],
        years: [...new Set(data?.map(doc => doc.year) || [])],
        semesters: [...new Set(data?.map(doc => doc.semester) || [])],
      });
    } catch (error) {
      console.error('Error loading unique values:', error);
    }
  };

  const searchDocuments = useCallback(async () => {
    setLoading(true);
    try {
      let query = supabase.from('documents').select('*');
      
      // Apply filters
      if (searchQuery) {
        query = query.or(`title.ilike.%${searchQuery}%,description.ilike.%${searchQuery}%,subject.ilike.%${searchQuery}%,uploader_name.ilike.%${searchQuery}%`);
      }
      
      if (filters.course !== 'all') {
        query = query.eq('course', filters.course);
      }
      
      if (filters.branch !== 'all') {
        query = query.eq('branch', filters.branch);
      }
      
      if (filters.subject) {
        query = query.ilike('subject', `%${filters.subject}%`);
      }
      
      if (filters.subjectCode) {
        query = query.ilike('subject_code', `%${filters.subjectCode}%`);
      }
      
      if (filters.documentType !== 'all') {
        query = query.eq('file_type', filters.documentType);
      }
      
      if (filters.regulation !== 'all') {
        query = query.eq('regulation', filters.regulation);
      }
      
      if (filters.year !== 'all') {
        query = query.eq('year', filters.year);
      }
      
      if (filters.semester !== 'all') {
        query = query.eq('semester', filters.semester);
      }
      
      if (filters.uploader) {
        query = query.ilike('uploader_name', `%${filters.uploader}%`);
      }
      
      query = query.order('created_at', { ascending: false }).limit(100);
      
      const { data, error } = await query;
      
      if (error) throw error;
      
      // Filter by tags if specified (since Supabase doesn't support array search easily)
      let filteredData = data || [];
      if (filters.tags) {
        filteredData = filteredData.filter(doc => 
          doc.tags?.some((tag: string) => tag.toLowerCase().includes(filters.tags.toLowerCase()))
        );
      }
      
      setDocuments(filteredData);
    } catch (error) {
      console.error('Error searching documents:', error);
      setDocuments([]);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, filters]);

  // Documents are already filtered by the database query
  const filteredDocuments = documents;

  const clearFilters = () => {
    setFilters({
      course: 'all',
      branch: 'all',
      subject: '',
      subjectCode: '',
      documentType: 'all',
      regulation: 'all',
      year: 'all',
      semester: 'all',
      uploader: '',
      tags: '',
    });
    setSearchQuery('');
  };

  const activeFiltersCount = Object.values(filters).filter(value => value !== 'all' && value !== '').length + (searchQuery ? 1 : 0);

  if (loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-9 w-full" />
        <div className="flex gap-2">
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-24" />
          <Skeleton className="h-8 w-20" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3">
          {Array.from({ length: 12 }).map((_, i) => (
            <Skeleton key={i} className="h-64 w-full" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="space-y-3">
        {activeFiltersCount > 0 && (
          <Badge variant="secondary" className="w-fit">
            {activeFiltersCount} filter{activeFiltersCount > 1 ? 's' : ''} active
          </Badge>
        )}

        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search documents..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 h-9"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSearchQuery('')}
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          )}
        </div>

        {/* Quick Filters */}
        <div className="flex flex-wrap gap-2 items-center">
          <Select value={filters.course} onValueChange={(value) => setFilters(prev => ({ ...prev, course: value }))}>
            <SelectTrigger className="w-24 h-8 text-xs">
              <SelectValue placeholder="Course" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {uniqueValues.courses.map(course => (
                <SelectItem key={course} value={course}>{course}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={filters.documentType} onValueChange={(value) => setFilters(prev => ({ ...prev, documentType: value }))}>
            <SelectTrigger className="w-24 h-8 text-xs">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              {documentTypes.map(type => (
                <SelectItem key={type} value={type}>{type}</SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Button 
            variant="outline" 
            size="sm" 
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="h-8 px-3 text-xs"
          >
            <Filter className="h-3 w-3 mr-1" />
            Advanced
          </Button>

          {activeFiltersCount > 0 && (
            <Button variant="outline" onClick={clearFilters} size="sm" className="h-8 px-3 text-xs">
              Clear ({activeFiltersCount})
            </Button>
          )}
        </div>

        {/* Advanced Filters */}
        {showAdvanced && (
          <div className="bg-muted/50 p-3 rounded-lg space-y-3">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2">
              <Select value={filters.branch} onValueChange={(value) => setFilters(prev => ({ ...prev, branch: value }))}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Branch" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Branches</SelectItem>
                  {uniqueValues.branches.map(branch => (
                    <SelectItem key={branch} value={branch}>{branch.split('(')[0].trim()}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Input
                placeholder="Subject"
                value={filters.subject}
                onChange={(e) => setFilters(prev => ({ ...prev, subject: e.target.value }))}
                className="h-8 text-xs"
              />

              <Input
                placeholder="Subject Code"
                value={filters.subjectCode}
                onChange={(e) => setFilters(prev => ({ ...prev, subjectCode: e.target.value }))}
                className="h-8 text-xs"
              />

              <Select value={filters.regulation} onValueChange={(value) => setFilters(prev => ({ ...prev, regulation: value }))}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Regulation" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Regulations</SelectItem>
                  {uniqueValues.regulations.filter(reg => reg && reg.trim()).map(regulation => (
                    <SelectItem key={regulation} value={regulation}>{regulation}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filters.year} onValueChange={(value) => setFilters(prev => ({ ...prev, year: value }))}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Year" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Years</SelectItem>
                  {uniqueValues.years.filter(year => year && year.trim()).map(year => (
                    <SelectItem key={year} value={year}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filters.semester} onValueChange={(value) => setFilters(prev => ({ ...prev, semester: value }))}>
                <SelectTrigger className="h-8 text-xs">
                  <SelectValue placeholder="Semester" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Semesters</SelectItem>
                  {uniqueValues.semesters.filter(semester => semester && semester.trim()).map(semester => (
                    <SelectItem key={semester} value={semester}>{semester}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Input
                placeholder="Uploader"
                value={filters.uploader}
                onChange={(e) => setFilters(prev => ({ ...prev, uploader: e.target.value }))}
                className="h-8 text-xs"
              />

              <Input
                placeholder="Tags"
                value={filters.tags}
                onChange={(e) => setFilters(prev => ({ ...prev, tags: e.target.value }))}
                className="h-8 text-xs"
              />
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div>
        <p className="text-xs text-muted-foreground mb-2">
          {loading ? 'Searching...' : `${filteredDocuments.length} document${filteredDocuments.length !== 1 ? 's' : ''}`}
          {searchQuery && !loading && ` for "${searchQuery}"`}
        </p>

        {filteredDocuments.length > 0 ? (
          <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2">
            {filteredDocuments.map((document) => (
              <DocumentCard key={document.id} document={document} />
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <Search className="h-12 w-12 mx-auto text-muted-foreground mb-2" />
            <div>
              <h3 className="text-sm font-medium">No documents found</h3>
              <p className="text-xs text-muted-foreground mb-3">
                Try adjusting your search terms or filters
              </p>
            </div>
            {activeFiltersCount > 0 && (
              <Button variant="outline" onClick={clearFilters} size="sm">
                Clear filters
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}