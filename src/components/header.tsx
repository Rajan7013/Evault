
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
  Moon,
  Sun,
  WifiOff,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { UserNav } from '@/components/user-nav';
import { cn } from '@/lib/utils';
import { usePathname, useRouter } from 'next/navigation';
import { Input } from './ui/input';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [isDark, setIsDark] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    const handleOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };

    // Set initial dark mode state from documentElement
    const isDarkTheme = document.documentElement.classList.contains('dark');
    setIsDark(isDarkTheme);

    // Add a MutationObserver to watch for class changes on the root element
    const observer = new MutationObserver((mutations) => {
        mutations.forEach((mutation) => {
            if (mutation.attributeName === 'class') {
                const newIsDark = (mutation.target as HTMLElement).classList.contains('dark');
                setIsDark(newIsDark);
            }
        });
    });

    observer.observe(document.documentElement, { attributes: true });
    
    window.addEventListener('scroll', handleScroll);
    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);
    handleOnlineStatus();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
      observer.disconnect();
    };
  }, []);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  };

  const navLinks = [
    { href: '/', label: 'Home', icon: Home },
    { href: '/documents', label: 'Documents', icon: FileText },
    { href: '/search', label: 'Search', icon: Search },
    { href: '/downloads', label: 'Downloads', icon: Download },
  ];

  return (
    <header className={cn(
      "sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-gradient-to-r from-[hsl(var(--header-gradient-start))] to-[hsl(var(--header-gradient-end))] bg-opacity-80 px-4 text-header-foreground transition-all duration-300 backdrop-blur-sm lg:h-[70px] lg:px-6",
      scrolled ? "shadow-md border-border" : "border-transparent"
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
              "flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200",
              pathname === href 
                ? 'bg-primary text-primary-foreground shadow-sm' 
                : 'text-muted-foreground hover:text-foreground hover:bg-muted'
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
           <Input
            type="search"
            placeholder="Quick search..."
            className="w-full appearance-none bg-background/80 pl-10 shadow-none md:w-56 lg:w-64 rounded-full transition-all duration-300 focus:w-72 lg:focus:w-80 focus:ring-2 focus:ring-primary"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={handleSearch}
            icon={<Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />}
          />
        </div>
        <Button asChild className="hidden md:flex bg-accent hover:bg-accent/80 text-accent-foreground shadow-sm hover:shadow-md hover:shadow-accent/30 transition-all">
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
            <Button variant="ghost" size="icon" onClick={toggleTheme} className="rounded-full text-header-foreground hover:text-primary hover:bg-primary/10">
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <Button asChild variant="ghost" size="icon" className="rounded-full text-header-foreground hover:text-primary hover:bg-primary/10">
              <Link href="/notifications">
                <Bell className="h-5 w-5" />
              </Link>
            </Button>
             <Button asChild variant="ghost" size="icon" className="rounded-full text-header-foreground hover:text-primary hover:bg-primary/10">
              <Link href="/settings">
                <Settings className="h-5 w-5" />
              </Link>
            </Button>
            <UserNav />
        </div>
      </div>

      {/* Mobile Navigation */}
      <Sheet>
        <SheetTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 md:hidden text-header-foreground"
          >
            <PanelLeft className="h-5 w-5" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0 bg-gradient-to-b from-[hsl(var(--header-gradient-start))] to-[hsl(var(--header-gradient-end))] border-r-border backdrop-blur-sm">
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
