
'use client';

import { DocumentCard } from '@/components/document-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Card } from './ui/card';
import { useFirestore } from '@/firebase';
import { collection, query, where, getDocs, QueryConstraint } from 'firebase/firestore';
import { useState } from 'react';
import { Skeleton } from './ui/skeleton';
import { FirestoreDocument } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';

type Filters = {
  documentType: string;
  course: string;
  branch: string;
  year: string;
  semester: string;
  regulation: string;
};

export function SearchPage() {
    const firestore = useFirestore();
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<(FirestoreDocument & { id: string })[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);
    const [filters, setFilters] = useState<Filters>({
        documentType: '',
        course: '',
        branch: '',
        year: '',
        semester: '',
        regulation: '',
    });

    const handleFilterChange = (filterName: keyof Filters, value: string) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const handleSearch = async () => {
        setLoading(true);
        setSearched(true);
        try {
            const documentsRef = collection(firestore, 'documents');
            const queryConstraints: QueryConstraint[] = [];

            if (searchQuery.trim()) {
                queryConstraints.push(where('tags', 'array-contains', searchQuery.trim().toLowerCase()));
            }

            Object.entries(filters).forEach(([key, value]) => {
                if (value) {
                    const field = key as keyof Filters;
                    if (field === 'year' || field === 'semester') {
                        queryConstraints.push(where(field, '==', Number(value)));
                    } else {
                        queryConstraints.push(where(field, '==', value));
                    }
                }
            });

            if (queryConstraints.length === 0) {
              setSearchResults([]);
              setLoading(false);
              return;
            }

            const q = query(documentsRef, ...queryConstraints);
            const querySnapshot = await getDocs(q);
            const results = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as FirestoreDocument & { id: string }));
            setSearchResults(results);
        } catch (error) {
            console.error("Error searching documents: ", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center">
                <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">
                    Search Documents
                </h1>
            </div>

            <Card className="p-4 shadow-lg shadow-primary/10 bg-card/50 border-border/20">
              <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                  <Input
                      placeholder="Search by keyword, tag..."
                      className="bg-background/80 flex-grow"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                      icon={<Search className="h-4 w-4 text-muted-foreground" />}
                  />
                  <Button className="w-full md:w-auto" onClick={handleSearch} disabled={loading}>
                      <Search className="mr-2 h-4 w-4" />
                      {loading ? 'Searching...' : 'Search'}
                  </Button>
                </div>
                <Accordion type="single" collapsible>
                  <AccordionItem value="filters" className='border-none'>
                    <AccordionTrigger>
                      <Button variant="ghost">
                        <SlidersHorizontal className="mr-2 h-4 w-4" />
                        Advanced Filters
                      </Button>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 p-4 rounded-lg bg-background/30">
                          <Select value={filters.documentType} onValueChange={(v) => handleFilterChange('documentType', v)}>
                              <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
                              <SelectContent>
                                  <SelectItem value="Notes">Notes</SelectItem>
                                  <SelectItem value="Exam Paper">Exam Paper</SelectItem>
                                  <SelectItem value="PPT">PPT</SelectItem>
                                  <SelectItem value="Word">Word</SelectItem>
                              </SelectContent>
                          </Select>
                           <Select value={filters.course} onValueChange={(v) => handleFilterChange('course', v)}>
                              <SelectTrigger><SelectValue placeholder="Course" /></SelectTrigger>
                              <SelectContent>
                                  <SelectItem value="B-Tech">B-Tech</SelectItem>
                                  <SelectItem value="M-Tech">M-Tech</SelectItem>
                                  <SelectItem value="MBA">MBA</SelectItem>
                              </SelectContent>
                          </Select>
                          <Select value={filters.branch} onValueChange={(v) => handleFilterChange('branch', v)}>
                              <SelectTrigger><SelectValue placeholder="Branch" /></SelectTrigger>
                              <SelectContent>
                                  <SelectItem value="Computer Science and Engineering">CSE</SelectItem>
                                  <SelectItem value="Information Technology">IT</SelectItem>
                                  <SelectItem value="Electronics and Communication Engineering">ECE</SelectItem>
                              </SelectContent>
                          </Select>
                          <Select value={filters.year} onValueChange={(v) => handleFilterChange('year', v)}>
                              <SelectTrigger><SelectValue placeholder="Year" /></SelectTrigger>
                              <SelectContent>
                                  <SelectItem value="1">1</SelectItem>
                                  <SelectItem value="2">2</SelectItem>
                                  <SelectItem value="3">3</SelectItem>
                                  <SelectItem value="4">4</SelectItem>
                              </SelectContent>
                          </Select>
                          <Select value={filters.semester} onValueChange={(v) => handleFilterChange('semester', v)}>
                              <SelectTrigger><SelectValue placeholder="Semester" /></SelectTrigger>
                              <SelectContent>
                                  <SelectItem value="1">1</SelectItem>
                                  <SelectItem value="2">2</SelectItem>
                              </SelectContent>
                          </Select>
                          <Select value={filters.regulation} onValueChange={(v) => handleFilterChange('regulation', v)}>
                              <SelectTrigger><SelectValue placeholder="Regulation" /></SelectTrigger>
                              <SelectContent>
                                <SelectItem value="R23">R23</SelectItem>
                                <SelectItem value="R25">R25</SelectItem>
                              </SelectContent>
                          </Select>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            </Card>

            <div>
                {loading ? (
                    <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4 mt-6">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="flex flex-col space-y-3">
                                <Skeleton className="h-[200px] w-full rounded-xl" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-4/5" />
                                    <Skeleton className="h-4 w-2/5" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : searched ? (
                    <>
                        <p className='text-muted-foreground my-6'>Showing {searchResults.length} results.</p>
                        {searchResults.length > 0 ? (
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {searchResults.map((doc) => (
                                    <DocumentCard key={doc.id} document={doc} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16">
                              <p className="text-lg text-muted-foreground">No documents found matching your criteria.</p>
                              <p className="text-sm text-muted-foreground">Try adjusting your search query or filters.</p>
                            </div>
                        )}
                    </>
                ) : (
                  <div className="text-center py-16">
                    <p className="text-lg text-muted-foreground">Enter a search term and apply filters to find documents.</p>
                  </div>
                )}
            </div>
        </div>
    );
}
