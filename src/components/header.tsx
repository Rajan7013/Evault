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

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Browse', icon: BookCopy },
    { href: '/my-documents', label: 'My Documents', icon: FileText },
  ];

  return (
    <header className={cn(
      "sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card/80 px-4 transition-all duration-300 backdrop-blur-sm lg:h-[70px] lg:px-6",
      scrolled ? "shadow-lg shadow-primary/10" : ""
    )}>
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-3 font-headline text-2xl font-bold text-primary transition-transform hover:scale-105">
          <BookCopy className="h-7 w-7" />
          <span className="hidden md:inline">AcadeShare</span>
        </Link>
      </div>

      <nav className="ml-6 hidden md:flex items-center gap-1 rounded-full bg-background/50 p-1">
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
              pathname === href 
                ? 'bg-primary text-primary-foreground shadow-md' 
                : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
            )}
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        ))}
      </nav>

      <div className="flex w-full flex-1 items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
        <form className="ml-auto flex-1 sm:flex-initial">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search documents..."
              className="w-full appearance-none bg-background/80 pl-10 shadow-none md:w-64 lg:w-80 rounded-full transition-width duration-300 focus:w-72 lg:focus:w-96 focus:ring-2 focus:ring-accent"
            />
          </div>
        </form>
        <Button asChild className="hidden md:flex bg-secondary hover:bg-secondary/80">
          <Link href="/upload">
            <Upload className="h-5 w-5" />
            Upload
          </Link>
        </Button>
        <Button variant="ghost" size="icon" className="rounded-full text-muted-foreground hover:text-accent hover:bg-accent/10">
          <Bell className="h-5 w-5" />
        </Button>
        <UserNav />
      </div>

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
              {navLinks.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-4 rounded-xl px-3 py-2 transition-all hover:bg-primary/10",
                    pathname === href ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                  )}
                >
                  <Icon className="h-5 w-5" />
                  {label}
                </Link>
              ))}
                <Link
                  href="/upload"
                  className={cn(
                    "flex items-center gap-4 rounded-xl px-3 py-2 transition-all hover:bg-primary/10",
                    pathname === '/upload' ? 'text-primary bg-primary/10' : 'text-muted-foreground'
                  )}
                >
                  <Upload className="h-5 w-5" />
                  Upload
                </Link>
            </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
