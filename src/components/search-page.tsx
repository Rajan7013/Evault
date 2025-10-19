'use client';

import { DocumentCard } from '@/components/document-card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { mockDocuments } from '@/lib/mock-data';
import { Search } from 'lucide-react';
import { Card } from './ui/card';

export function SearchPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center">
        <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">
          Search Documents
        </h1>
      </div>

      {/* Filters Bar */}
      <Card className="p-4 shadow-lg shadow-primary/10 bg-card/50 border-border/20">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 items-center">
            <Input
              placeholder="Search by keyword, subject..."
              className="bg-background/80 lg:col-span-2"
              icon={<Search className="h-4 w-4 text-muted-foreground" />}
            />
            
            <Select>
              <SelectTrigger><SelectValue placeholder="Sort By: Relevance" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="relevance">Relevance</SelectItem>
                <SelectItem value="popular">Popularity</SelectItem>
                <SelectItem value="recent">Most Recent</SelectItem>
              </SelectContent>
            </Select>

            <Select>
              <SelectTrigger><SelectValue placeholder="Type: Any" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Type</SelectItem>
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

            <Select>
              <SelectTrigger><SelectValue placeholder="Course: Any" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="any">Any Course</SelectItem>
                <SelectItem value="B-Tech">B-Tech</SelectItem>
                <SelectItem value="M-Tech">M-Tech</SelectItem>
                <SelectItem value="MBA">MBA</SelectItem>
              </SelectContent>
            </Select>
            
            <Select>
                <SelectTrigger><SelectValue placeholder="Branch: Any" /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="any">Any Branch</SelectItem>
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
            
            <Select>
                <SelectTrigger><SelectValue placeholder="Year: Any" /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="any">Any Year</SelectItem>
                    <SelectItem value="1">1st Year</SelectItem>
                    <SelectItem value="2">2nd Year</SelectItem>
                    <SelectItem value="3">3rd Year</SelectItem>
                    <SelectItem value="4">4th Year</SelectItem>
                </SelectContent>
            </Select>

             <Select>
                <SelectTrigger><SelectValue placeholder="Semester: Any" /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="any">Any Semester</SelectItem>
                    <SelectItem value="1">1st Semester</SelectItem>
                    <SelectItem value="2">2nd Semester</SelectItem>
                </SelectContent>
            </Select>
            
            <Select>
                <SelectTrigger><SelectValue placeholder="Regulation: Any" /></SelectTrigger>
                <SelectContent>
                    <SelectItem value="any">Any Regulation</SelectItem>
                    <SelectItem value="R23">R23</SelectItem>
                    <SelectItem value="R25">R25</SelectItem>
                </SelectContent>
            </Select>

            <Button className="w-full xl:col-span-2">
                <Search className="mr-2 h-4 w-4" />
                Apply Filters
            </Button>
        </div>
      </Card>
      
      {/* Results Section */}
      <div>
        <p className='text-muted-foreground mb-6'>Showing {mockDocuments.length} results.</p>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {mockDocuments.map((doc) => (
                <DocumentCard key={doc.id} document={doc} />
            ))}
        </div>
      </div>
    </div>
  );
}
