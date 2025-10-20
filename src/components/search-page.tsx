
'use client';

import { DocumentCard } from '@/components/document-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { Card } from './ui/card';
import { useFirestore } from '@/firebase';
import { collection, query, where, getDocs, QueryConstraint } from 'firebase/firestore';
import { useState } from 'react';
import { Skeleton } from './ui/skeleton';
import { FirestoreDocument } from '@/lib/types';

type Filters = {
  documentType: string;
  course: string;
  branch: string;
  year: string;
  semester: string;
  regulation: string;
  subject: string;
  subjectCode: string;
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
        subject: '',
        subjectCode: '',
    });

    const handleFilterChange = (filterName: keyof Filters, value: string) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const handleSearch = async () => {
        setLoading(true);
        setSearched(true);
        try {
            const documentsRef = collection(firestore, 'documents');
            let queryConstraints: QueryConstraint[] = [];

            if (searchQuery.trim()) {
                queryConstraints.push(where('tags', 'array-contains-any', searchQuery.trim().toLowerCase().split(' ')));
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

            if (queryConstraints.length === 0 && !searchQuery.trim()) {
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
                <div className="flex flex-col md:flex-row gap-4">
                  <Input
                      placeholder="Search by keyword, tag..."
                      className="bg-background/80 flex-grow"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  />
                  <Button className="w-full md:w-auto" onClick={handleSearch} disabled={loading}>
                      <Search className="mr-2 h-4 w-4" />
                      {loading ? 'Searching...' : 'Search'}
                  </Button>
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 pt-2">
                    <Select value={filters.documentType} onValueChange={(v) => handleFilterChange('documentType', v)}>
                        <SelectTrigger className="bg-background/80"><SelectValue placeholder="Type" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Notes">Notes</SelectItem>
                            <SelectItem value="Exam Paper">Exam Paper</SelectItem>
                            <SelectItem value="Assignment">Assignment</SelectItem>
                            <SelectItem value="Image">Image</SelectItem>
                            <SelectItem value="PPT">PPT</SelectItem>
                            <SelectItem value="PDF">PDF</SelectItem>
                            <SelectItem value="Word">Word Document</SelectItem>
                            <SelectItem value="Lab Manual">Lab Manual</SelectItem>
                            <SelectItem value="ZIP">ZIP</SelectItem>
                            <SelectItem value="JSON">JSON</SelectItem>
                            <SelectItem value="CSV">CSV</SelectItem>
                            <SelectItem value="Certificate">Certificate</SelectItem>
                            <SelectItem value="Resume">Resume</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={filters.course} onValueChange={(v) => handleFilterChange('course', v)}>
                        <SelectTrigger className="bg-background/80"><SelectValue placeholder="Course" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="B-Tech">B-Tech</SelectItem>
                            <SelectItem value="M-Tech">M-Tech</SelectItem>
                            <SelectItem value="MBA">MBA</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={filters.branch} onValueChange={(v) => handleFilterChange('branch', v)}>
                        <SelectTrigger className="bg-background/80"><SelectValue placeholder="Branch" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Computer Science and Engineering">Computer Science and Engineering (CSE)</SelectItem>
                            <SelectItem value="CSE (Artificial Intelligence and Machine Learning)">CSE (Artificial Intelligence and Machine Learning)</SelectItem>
                            <SelectItem value="CSE (Data Science)">CSE (Data Science)</SelectItem>
                            <SelectItem value="CSE (Cyber Security)">CSE (Cyber Security)</SelectItem>
                            <SelectItem value="Information Technology">Information Technology (IT)</SelectItem>
                            <SelectItem value="Electronics and Communication Engineering">Electronics and Communication Engineering (ECE)</SelectItem>
                            <SelectItem value="Electrical and Electronics Engineering">Electrical and Electronics Engineering (EEE)</SelectItem>
                            <SelectItem value="Mechanical Engineering">Mechanical Engineering (ME)</SelectItem>
                            <SelectItem value="Civil Engineering">Civil Engineering (CE)</SelectItem>
                            <SelectItem value="Aeronautical Engineering">Aeronautical Engineering</SelectItem>
                            <SelectItem value="Chemical Engineering">Chemical Engineering</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={filters.year} onValueChange={(v) => handleFilterChange('year', v)}>
                        <SelectTrigger className="bg-background/80"><SelectValue placeholder="Year" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="1">1st Year</SelectItem>
                            <SelectItem value="2">2nd Year</SelectItem>
                            <SelectItem value="3">3rd Year</SelectItem>
                            <SelectItem value="4">4th Year</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={filters.semester} onValueChange={(v) => handleFilterChange('semester', v)}>
                        <SelectTrigger className="bg-background/80"><SelectValue placeholder="Semester" /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="1">1st Sem</SelectItem>
                            <SelectItem value="2">2nd Sem</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={filters.regulation} onValueChange={(v) => handleFilterChange('regulation', v)}>
                        <SelectTrigger className="bg-background/80"><SelectValue placeholder="Regulation" /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="R23">R23</SelectItem>
                          <SelectItem value="R25">R25</SelectItem>
                        </SelectContent>
                    </Select>
                    <Input
                        placeholder="Subject"
                        className="bg-background/80"
                        value={filters.subject}
                        onChange={(e) => handleFilterChange('subject', e.target.value)}
                    />
                    <Input
                        placeholder="Subject Code"
                        className="bg-background/80"
                        value={filters.subjectCode}
                        onChange={(e) => handleFilterChange('subjectCode', e.target.value)}
                    />
                </div>
              </div>
            </Card>

            <div>
                {loading ? (
                    <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-4 mt-6">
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
                    <p className="text-lg text-muted-foreground">Enter a search term or apply filters to find documents.</p>
                  </div>
                )}
            </div>
        </div>
    );
}

    
    