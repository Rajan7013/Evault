
'use client';

import { useState } from 'react';
import { DocumentList } from '@/components/document-list';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card } from './ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { SlidersHorizontal, Search } from 'lucide-react';
import { cn } from '@/lib/utils';

export function DocumentsPage() {
  const [isAdvancedSearchOpen, setIsAdvancedSearchOpen] = useState(false);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center justify-between">
        <h1 className="font-headline text-3xl font-bold md:text-4xl text-foreground">
          Browse Documents
        </h1>
      </div>

      <Accordion type="single" collapsible onValueChange={(value) => setIsAdvancedSearchOpen(!!value)}>
        <AccordionItem value="advanced-search" className="border-none">
          <div className="flex justify-end">
            <AccordionTrigger className={cn("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 motion-safe:hover:-translate-y-px motion-safe:active:scale-95 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", "hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2 hover:no-underline")}>
                <span>
                    <SlidersHorizontal className="mr-2 h-4 w-4 inline-block" />
                    Advanced Search
                </span>
            </AccordionTrigger>
          </div>
          <AccordionContent className="w-full">
            <Card className="p-4 mt-4 shadow-lg shadow-primary/10 bg-card/50 border-border/20">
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

                  <Input placeholder="Subject" className="bg-background/80" />

                  <Button className="w-full xl:col-span-2">
                      <Search className="mr-2 h-4 w-4" />
                      Apply Filters
                  </Button>
              </div>
            </Card>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
      
      <DocumentList />
    </div>
  );
}
