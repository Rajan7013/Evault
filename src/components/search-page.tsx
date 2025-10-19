'use client';

import { DocumentCard } from '@/components/document-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockDocuments } from '@/lib/mock-data';
import { SlidersHorizontal } from 'lucide-react';

export function SearchPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center">
        <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">
          Search Documents
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Filters Column */}
        <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24 shadow-lg shadow-primary/10 bg-card/50 border-border/20">
                <div className="flex items-center gap-2 mb-6">
                    <SlidersHorizontal className="h-5 w-5 text-primary" />
                    <h3 className="text-xl font-semibold font-headline">Filters</h3>
                </div>
                <div className="space-y-6">
                     <div>
                        <h4 className='text-sm font-medium mb-3'>Sort By</h4>
                        <RadioGroup defaultValue="relevance" className="flex flex-wrap gap-4">
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="relevance" id="r1" />
                                <Label htmlFor="r1">Relevance</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="popular" id="r2" />
                                <Label htmlFor="r2">Popularity</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="recent" id="r3" />
                                <Label htmlFor="r3">Most Recent</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="space-y-2">
                        <Label>Search Term</Label>
                        <Input placeholder="e.g., Algorithms" />
                    </div>
                    <div className="space-y-2">
                        <Label>Document Type</Label>
                        <Select>
                            <SelectTrigger><SelectValue placeholder="Any Type" /></SelectTrigger>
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
                    </div>
                     <div className="space-y-2">
                        <Label>Course</Label>
                        <Select>
                            <SelectTrigger><SelectValue placeholder="Any Course" /></SelectTrigger>
                            <SelectContent>
                                <SelectItem value="B-Tech">B-Tech</SelectItem>
                                <SelectItem value="M-Tech">M-Tech</SelectItem>
                                <SelectItem value="MBA">MBA</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="space-y-2">
                        <Label>Branch</Label>
                        <Select>
                            <SelectTrigger><SelectValue placeholder="Any Branch" /></SelectTrigger>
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
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Year</Label>
                            <Select>
                                <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="1">1</SelectItem>
                                    <SelectItem value="2">2</SelectItem>
                                    <SelectItem value="3">3</SelectItem>
                                    <SelectItem value="4">4</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                          <div className="space-y-2">
                            <Label>Regulation</Label>
                            <Select>
                                <SelectTrigger><SelectValue placeholder="Any" /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="R23">R23</SelectItem>
                                    <SelectItem value="R25">R25</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <Button className="w-full">Apply Filters</Button>
                </div>
            </Card>
        </div>

        {/* Results Column */}
        <div className="lg:col-span-3">
          <Card className="p-4 bg-transparent border-0 shadow-none">
            <CardContent className="p-0">
                <p className='text-muted-foreground mb-6'>Showing {mockDocuments.length} results.</p>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
                    {mockDocuments.map((doc) => (
                        <DocumentCard key={doc.id} document={doc} />
                    ))}
                </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
