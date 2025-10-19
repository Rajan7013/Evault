'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookCopy,
  PanelLeft,
  Search,
  Upload,
  FileText,
  Bell,
  Home,
  Download,
  Settings,
  SlidersHorizontal,
  Moon,
  Sun,
  WifiOff,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { UserNav } from '@/components/user-nav';
import { cn } from '@/lib/utils';
import { usePathname } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';


export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [isDark, setIsDark] = useState(true);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    const handleOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);

    // Initial check
    handleOnlineStatus();
    // Set initial theme based on system preference or saved state
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    setIsDark(document.documentElement.classList.contains('dark') || prefersDark);


    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
    };
  }, []);

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark');
    setIsDark(!isDark);
  };

  const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/my-documents', label: 'Documents', icon: FileText },
    { href: '/downloads', label: 'Downloads', icon: Download },
  ];

  return (
    <header className={cn(
      "sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card/80 px-4 transition-all duration-300 backdrop-blur-sm lg:h-[70px] lg:px-6",
      scrolled ? "shadow-lg shadow-primary/10 border-border/50" : "border-transparent"
    )}>
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-3 font-headline text-2xl font-bold text-primary transition-transform hover:scale-105">
          <BookCopy className="h-7 w-7" />
          <span className="hidden md:inline">AcadeShare</span>
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="ml-6 hidden md:flex items-center gap-1 rounded-full bg-background/50 p-1">
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-300",
              pathname === href 
                ? 'bg-primary text-primary-foreground shadow-md' 
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50 transform motion-safe:hover:-translate-y-px'
            )}
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        ))}
      </nav>

      {/* Actions & User Section */}
      <div className="flex w-full flex-1 items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <div className="ml-auto flex-1 sm:flex-initial relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search documents..."
            className="w-full appearance-none bg-background/80 pl-10 shadow-none md:w-56 lg:w-64 rounded-full transition-all duration-300 focus:w-72 lg:focus:w-80 focus:ring-2 focus:ring-accent"
          />
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10">
                    <SlidersHorizontal className="h-4 w-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-80" align="end">
                <DropdownMenuLabel>Advanced Search</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <div className="p-2 grid gap-4">
                    <div>
                        <h4 className='text-sm font-medium mb-2'>Sort By</h4>
                        <RadioGroup defaultValue="relevance" className="flex gap-4">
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
                    <DropdownMenuSeparator />
                    <div>
                        <h4 className='text-sm font-medium mb-2'>Filter by</h4>
                        <div className="grid grid-cols-2 gap-4">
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
                             <div className="space-y-2 col-span-2">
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
                             <div className="space-y-2">
                                <Label>Year</Label>
                                <Select>
                                    <SelectTrigger><SelectValue placeholder="Any Year" /></SelectTrigger>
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
                                    <SelectTrigger><SelectValue placeholder="Any Regulation" /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="R23">R23</SelectItem>
                                        <SelectItem value="R25">R25</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </div>
                </div>
                 <DropdownMenuSeparator />
                 <DropdownMenuItem>
                    <Button className="w-full">Apply Filters</Button>
                 </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        </div>
        <Button asChild className="hidden md:flex bg-secondary hover:bg-secondary/80 text-secondary-foreground shadow-md hover:shadow-lg hover:shadow-secondary/30">
          <Link href="/upload">
            <Upload className="h-5 w-5" />
            Upload
          </Link>
        </Button>
        
        <div className='flex items-center gap-2'>
            {!isOnline && (
                 <div className='flex items-center gap-2 text-muted-foreground' title='You are offline'>
                    <WifiOff className="h-5 w-5" />
                 </div>
            )}
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10">
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10">
              <Bell className="h-5 w-5" />
            </Button>
             <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10">
              <Settings className="h-5 w-5" />
            </Button>
            <UserNav />
        </div>
      </div>

      {/* Mobile Navigation */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="shrink-0 md:hidden"
          >
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0 bg-card/95 border-r-border">
           <div className="flex h-16 items-center border-b px-4 lg:h-[70px] lg:px-6">
              <Link href="/" className="flex items-center gap-3 font-headline text-2xl font-bold text-primary">
                <BookCopy className="h-7 w-7" />
                <span>AcadeShare</span>
              </Link>
            </div>
            <nav className="grid gap-2 text-lg font-medium p-4">
              {[...navLinks, { href: '/upload', label: 'Upload', icon: Upload }].map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-4 rounded-xl px-3 py-2 transition-all hover:bg-primary/10 active:scale-95",
                    pathname === href ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </Link>
              ))}
            </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
