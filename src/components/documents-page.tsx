
'use client';

import { DocumentCard } from '@/components/document-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { Card } from './ui/card';
import { useFirestore } from '@/firebase';
import { collection, query, where, getDocs, QueryConstraint, orderBy, limit } from 'firebase/firestore';
import { useState } from 'react';
import { Skeleton } from './ui/skeleton';
import { FirestoreDocument } from '@/lib/types';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { useCollection } from 'react-firebase-hooks/firestore';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';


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

export function DocumentsPage() {
    const firestore = useFirestore();
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<(FirestoreDocument & { id: string })[] | null>(null);
    const [loading, setLoading] = useState(false);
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
    
    const documentsRef = collection(firestore, 'documents');
    const recentQuery = query(documentsRef, orderBy('uploadDate', 'desc'), limit(20));
    const popularQuery = query(documentsRef, orderBy('downloads', 'desc'), limit(20));

    const [recentDocuments, recentLoading] = useCollection(recentQuery);
    const [popularDocuments, popularLoading] = useCollection(popularQuery);

    const handleFilterChange = (filterName: keyof Filters, value: string) => {
        setFilters(prev => ({ ...prev, [filterName]: value }));
    };

    const handleSearch = async () => {
        setLoading(true);
        try {
            let queryConstraints: QueryConstraint[] = [];
            const searchKeywords = searchQuery.trim().toLowerCase().split(' ').filter(Boolean);

            if (searchKeywords.length > 0) {
                 queryConstraints.push(where('tags', 'array-contains-any', searchKeywords));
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
              setSearchResults(null);
              setLoading(false);
              return;
            }

            const q = query(documentsRef, ...queryConstraints, orderBy('uploadDate', 'desc'));
            const querySnapshot = await getDocs(q);
            const results = querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as FirestoreDocument & { id: string }));
            setSearchResults(results);
        } catch (error) {
            console.error("Error searching documents: ", error);
            setSearchResults([]);
        } finally {
            setLoading(false);
        }
    };
    
    const clearSearch = () => {
        setSearchQuery('');
        setFilters({
            documentType: '', course: '', branch: '', year: '',
            semester: '', regulation: '', subject: '', subjectCode: '',
        });
        setSearchResults(null);
    }
    
    const isFilterActive = searchQuery.trim() !== '' || Object.values(filters).some(v => v !== '');

    const DocumentGrid = ({ documents, loading: gridLoading, count = 8 }: { documents: any[] | undefined, loading: boolean, count?: number }) => {
        if (loading || gridLoading) {
            return (
                <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4 mt-6">
                    {Array.from({ length: count }).map((_, i) => (
                        <div key={i} className="flex flex-col space-y-3">
                            <Skeleton className="h-[200px] w-full rounded-xl" />
                            <div className="space-y-2">
                                <Skeleton className="h-4 w-4/5" />
                                <Skeleton className="h-4 w-2/5" />
                            </div>
                        </div>
                    ))}
                </div>
            );
        }

        if (searchResults && searchResults.length === 0) {
             return (
                <div className="text-center py-16">
                    <p className="text-lg text-muted-foreground">No documents found matching your criteria.</p>
                    <p className="text-sm text-muted-foreground">Try adjusting your search query or filters.</p>
                </div>
            );
        }

        const documentsToDisplay = searchResults ?? documents;

        if (documentsToDisplay && documentsToDisplay.length > 0) {
            return (
                 <div className="grid gap-6 md:grid-cols-2 md:gap-8 lg:grid-cols-3 xl:grid-cols-4 mt-6">
                    {documentsToDisplay.map((doc) => (
                        <DocumentCard key={doc.id} document={{ ...(doc.data ? doc.data() : doc), id: doc.id } as FirestoreDocument & { id: string }} />
                    ))}
                </div>
            )
        }
        
        return <div className="mt-6 text-center text-muted-foreground">No documents found.</div>
    }


    return (
        <div className="flex flex-col gap-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
                <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">
                    Browse Documents
                </h1>
            </div>

            <Collapsible>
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
                            <CollapsibleTrigger asChild>
                                <Button variant="outline" className="w-full md:w-auto">
                                    <SlidersHorizontal className="mr-2 h-4 w-4" />
                                    Advanced Search
                                </Button>
                            </CollapsibleTrigger>
                             {isFilterActive && (
                                <Button variant="ghost" onClick={clearSearch} className="w-full md:w-auto">
                                    <X className="mr-2 h-4 w-4" />
                                    Clear
                                </Button>
                            )}
                            <Button className="w-full md:w-auto" onClick={handleSearch} disabled={loading}>
                                <Search className="mr-2 h-4 w-4" />
                                {loading ? 'Searching...' : 'Search'}
                            </Button>
                        </div>
                        
                        <CollapsibleContent>
                             <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 pt-4">
                                <Select value={filters.documentType} onValueChange={(v) => handleFilterChange('documentType', v)}>
                                    <SelectTrigger className="bg-background/80"><SelectValue placeholder="Type" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="Notes">Notes</SelectItem>
                                        <SelectItem value="Exam Paper">Exam Paper</SelectItem>
                                        <SelectItem value="Assignment">Assignment</SelectItem>
                                        <SelectItem value="Image">Image</SelectItem>
                                        <SelectItem value="PPT">PPT</SelectItem>
                                        <SelectItem value="PDF">PDF</SelectItem>
                                        <SelectItem value="Word Document">Word Document</SelectItem>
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
                                        <SelectItem value="Computer Science and Engineering">Computer Science and Engineering</SelectItem>
                                        <SelectItem value="CSE (Artificial Intelligence and Machine Learning)">CSE (AI & ML)</SelectItem>
                                        <SelectItem value="CSE (Data Science)">CSE (Data Science)</SelectItem>
                                        <SelectItem value="CSE (Cyber Security)">CSE (Cyber Security)</SelectItem>
                                        <SelectItem value="Information Technology">Information Technology</SelectItem>
                                        <SelectItem value="Electronics and Communication Engineering">Electronics and Communication Engineering</SelectItem>
                                        <SelectItem value="Electrical and Electronics Engineering">Electrical and Electronics Engineering</SelectItem>
                                        <SelectItem value="Mechanical Engineering">Mechanical Engineering</SelectItem>
                                        <SelectItem value="Civil Engineering">Civil Engineering</SelectItem>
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
                        </CollapsibleContent>
                    </div>
                </Card>
            </Collapsible>

            {isFilterActive ? (
                <DocumentGrid documents={searchResults} loading={loading} count={8} />
            ) : (
                <Tabs defaultValue="recent">
                    <div className="flex items-center">
                        <TabsList>
                        <TabsTrigger value="recent">Recent</TabsTrigger>
                        <TabsTrigger value="popular">Popular</TabsTrigger>
                        </TabsList>
                    </div>
                    <TabsContent value="recent">
                        <DocumentGrid documents={recentDocuments?.docs} loading={recentLoading} count={8} />
                    </TabsContent>
                    <TabsContent value="popular">
                        <DocumentGrid documents={popularDocuments?.docs} loading={popularLoading} count={8} />
                    </TabsContent>
                </Tabs>
            )}
        </div>
    );
}

    