import Link from 'next/link';
import { BookCopy, Upload, Filter, ChevronsUpDown } from 'lucide-react';
import { Button } from './ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from './ui/collapsible';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';

export function AppSidebar() {
  return (
    <div className="flex h-full max-h-screen flex-col gap-2">
      <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold font-headline">
          <BookCopy className="h-6 w-6 text-primary" />
          <span className="">AcadeShare</span>
        </Link>
      </div>
      <div className="flex-1 overflow-auto py-2">
        <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
          <Link
            href="/"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <BookCopy className="h-4 w-4" />
            Browse Documents
          </Link>
          <Link
            href="/upload"
            className="flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary"
          >
            <Upload className="h-4 w-4" />
            Upload Document
          </Link>
          <Collapsible className="mt-4">
            <CollapsibleTrigger asChild>
                <Button variant="ghost" className="w-full justify-start gap-3 px-3">
                    <Filter className="h-4 w-4"/>
                    Filters
                    <ChevronsUpDown className="ml-auto h-4 w-4 opacity-50"/>
                </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 p-2 pl-10">
              <div className="grid gap-2">
                <Label htmlFor="regulation">Regulation</Label>
                <Select>
                  <SelectTrigger id="regulation">
                    <SelectValue placeholder="Select Regulation" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="r23">R23</SelectItem>
                    <SelectItem value="r25">R25</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="course">Course</Label>
                <Select>
                  <SelectTrigger id="course">
                    <SelectValue placeholder="Select Course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="btech">B-Tech</SelectItem>
                    <SelectItem value="mtech">M-Tech</SelectItem>
                    <SelectItem value="mba">MBA</SelectItem>
                    <SelectItem value="mca">MCA</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="branch">Branch</Label>
                <Select>
                  <SelectTrigger id="branch">
                    <SelectValue placeholder="Select Branch" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cse">Computer Science</SelectItem>
                    <SelectItem value="ece">Electrical Engineering</SelectItem>
                    <SelectItem value="me">Mechanical Engineering</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="year">Year</Label>
                <Select>
                  <SelectTrigger id="year">
                    <SelectValue placeholder="Select Year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1</SelectItem>
                    <SelectItem value="2">2</SelectItem>
                    <SelectItem value="3">3</SelectItem>
                    <SelectItem value="4">4</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full bg-accent hover:bg-accent/90">Apply Filters</Button>
            </CollapsibleContent>
          </Collapsible>
        </nav>
      </div>
    </div>
  );
}
