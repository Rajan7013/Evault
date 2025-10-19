'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  PanelLeft,
  Search,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { UserNav } from '@/components/user-nav';
import { AppSidebar } from './app-sidebar';
import { cn } from '@/lib/utils';

export function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={cn(
      "flex items-center gap-4 border-b bg-card/50 px-4 lg:px-6 sticky top-0 z-30 transition-all duration-300 backdrop-blur-sm",
      scrolled ? "h-14 lg:h-[60px] shadow-lg shadow-primary/10" : "h-16 lg:h-[70px]"
      )}>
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
        <SheetContent side="left" className="flex flex-col p-0 bg-card/80">
          <AppSidebar />
        </SheetContent>
      </Sheet>
      <div className="w-full flex-1">
        <form>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search documents..."
              className="w-full appearance-none bg-background/80 pl-10 shadow-none md:w-2/3 lg:w-1/3 rounded-full focus:ring-accent focus:ring-2"
            />
          </div>
        </form>
      </div>
      <UserNav />
    </header>
  );
}
