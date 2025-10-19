'use client';

import { DocumentCard } from '@/components/document-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import { Card } from './ui/card';
import { useFirestore } from '@/firebase';
import { collection, query, where, getDocs, orderBy, limit } from 'firebase/firestore';
import { useState } from 'react';
import { Skeleton } from './ui/skeleton';
import { FirestoreDocument } from '@/lib/types';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/utils';

export function SearchPage() {
    const firestore = useFirestore();
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<(FirestoreDocument & { id: string })[]>([]);
    const [loading, setLoading] = useState(false);
    const [searched, setSearched] = useState(false);

    const handleSearch = async () => {
        if (!searchQuery.trim()) return;

        setLoading(true);
        setSearched(true);
        try {
            const documentsRef = collection(firestore, 'documents');
            // This is a simple text search. For more advanced search, you would use a service like Algolia.
            // We are querying based on tags here.
            const q = query(documentsRef, where('tags', 'array-contains', searchQuery.toLowerCase()));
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

            <Accordion type="single" collapsible>
                <AccordionItem value="advanced-search" className="border-none">
                    <Card className="p-4 shadow-lg shadow-primary/10 bg-card/50 border-border/20">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-center">
                            <Input
                                placeholder="Search by keyword, tag..."
                                className="bg-background/80 lg:col-span-4"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                                icon={<Search className="h-4 w-4 text-muted-foreground" />}
                            />

                            <Button className="w-full" onClick={handleSearch} disabled={loading}>
                                <Search className="mr-2 h-4 w-4" />
                                {loading ? 'Searching...' : 'Search'}
                            </Button>
                        </div>
                    </Card>
                </AccordionItem>
            </Accordion>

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
                        <p className='text-muted-foreground mb-6'>Showing {searchResults.length} results for &quot;{searchQuery}&quot;.</p>
                        {searchResults.length > 0 ? (
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {searchResults.map((doc) => (
                                    <DocumentCard key={doc.id} document={doc} />
                                ))}
                            </div>
                        ) : (
                            <p className="mt-6 text-center text-muted-foreground">No documents found matching your search.</p>
                        )}
                    </>
                ) : (
                    <p className="mt-6 text-center text-muted-foreground">Enter a search term to find documents.</p>
                )}
            </div>
        </div>
    );
}
