'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  BookCopy,
  PanelLeft,
  Search,
  Upload,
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
    { href: '/', label: 'Browse Documents', icon: BookCopy },
    { href: '/upload', label: 'Upload Document', icon: Upload },
  ];

  return (
    <header className={cn(
      "flex items-center gap-4 border-b bg-card/80 px-4 lg:px-6 sticky top-0 z-30 transition-all duration-300 backdrop-blur-sm",
      scrolled ? "h-14 lg:h-[60px] shadow-lg shadow-primary/10" : "h-16 lg:h-[70px]"
    )}>
      <div className="flex h-14 items-center px-4 lg:px-6">
        <Link href="/" className="flex items-center gap-3 font-headline text-2xl font-bold text-primary">
          <BookCopy className="h-7 w-7" />
          <span className="hidden md:inline">AcadeShare</span>
        </Link>
      </div>

      <nav className="hidden md:flex items-center gap-6 text-base font-medium">
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-2 transition-colors hover:text-primary",
              pathname === href ? 'text-primary' : 'text-muted-foreground'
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
              className="w-full appearance-none bg-background/80 pl-10 shadow-none md:w-64 lg:w-96 rounded-full focus:ring-accent focus:ring-2"
            />
          </div>
        </form>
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
           <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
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
            </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
