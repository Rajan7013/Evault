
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
  Settings,
  Moon,
  Sun,
  WifiOff,
  Heart,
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
    { href: '/favorites', label: 'Favorites', icon: Heart },
  ];

  return (
    <header className={cn(
      "sticky top-0 z-30 flex h-12 items-center gap-2 border-b bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 px-3 text-white transition-all duration-500 backdrop-blur-md",
      scrolled ? "shadow-2xl shadow-purple-500/20 border-purple-300/30 bg-gradient-to-r from-purple-700 via-blue-700 to-cyan-600" : "border-transparent shadow-lg shadow-blue-500/10"
    )}>
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-white transition-all duration-300 hover:scale-110 hover:text-yellow-300 active:scale-95">
          <BookCopy className="h-5 w-5 drop-shadow-lg animate-pulse" />
          <span className="hidden md:inline bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent font-extrabold">AcadeShare</span>
        </Link>
      </div>

      {/* Desktop Navigation */}
      <nav className="ml-6 hidden md:flex items-center gap-2 rounded-full bg-white/20 backdrop-blur-md p-1 shadow-lg">
        {navLinks.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all duration-300 transform hover:scale-105 active:scale-95",
              pathname === href 
                ? 'bg-gradient-to-r from-yellow-400 to-orange-400 text-black shadow-lg shadow-yellow-400/50 animate-pulse' 
                : 'text-white/90 hover:text-white hover:bg-white/20 hover:shadow-md hover:shadow-white/20'
            )}
          >
            <Icon className={cn("h-4 w-4 transition-transform duration-300", pathname === href ? "animate-bounce" : "")} />
            {label}
          </Link>
        ))}
      </nav>

      {/* Actions & User Section */}
      <div className="flex w-full flex-1 items-center gap-6 md:ml-auto md:gap-4 lg:gap-6">
        <div className="ml-auto flex-1 sm:flex-initial relative">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-white/70 z-10" />
            <input
              id="header-search"
              name="search"
              type="search"
              placeholder="Search..."
              autoComplete="search"
              className="w-full appearance-none bg-white/20 backdrop-blur-md border-white/30 pl-8 sm:w-32 md:w-40 lg:w-48 rounded-full transition-all duration-500 focus:w-40 sm:focus:w-48 lg:focus:w-64 focus:ring-2 focus:ring-yellow-400 focus:bg-white/30 h-8 text-sm text-white placeholder:text-white/70 shadow-lg hover:shadow-xl hover:bg-white/25 border outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
            />
          </div>
        </div>
        <Button asChild size="sm" className="hidden md:flex bg-gradient-to-r from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white shadow-lg hover:shadow-xl hover:shadow-green-400/50 transition-all duration-300 transform hover:scale-105 active:scale-95 h-8 px-3 text-xs font-semibold">
          <Link href="/upload">
            <Upload className="h-4 w-4 animate-bounce" />
            Upload
          </Link>
        </Button>
        
        <div className='flex items-center gap-1 sm:gap-2 md:gap-3'>
            {!isOnline && (
                 <div className='flex items-center gap-2 text-red-300 animate-pulse' title='You are offline'>
                    <WifiOff className="h-4 w-4 animate-bounce" />
                 </div>
            )}
            <Button variant="ghost" size="sm" onClick={toggleTheme} className="rounded-full text-white hover:text-yellow-300 hover:bg-white/20 h-8 w-8 sm:h-9 sm:w-9 transition-all duration-300 transform hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-yellow-300/30">
                {isDark ? <Sun className="h-4 w-4 animate-spin" /> : <Moon className="h-4 w-4 animate-pulse" />}
            </Button>
            <Button asChild variant="ghost" size="sm" className="rounded-full text-white hover:text-blue-300 hover:bg-white/20 h-8 w-8 sm:h-9 sm:w-9 transition-all duration-300 transform hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-blue-300/30">
              <Link href="/notifications">
                <Bell className="h-4 w-4 hover:animate-swing" />
              </Link>
            </Button>
             <Button asChild variant="ghost" size="sm" className="rounded-full text-white hover:text-purple-300 hover:bg-white/20 h-8 w-8 sm:h-9 sm:w-9 transition-all duration-300 transform hover:scale-110 active:scale-95 hover:shadow-lg hover:shadow-purple-300/30">
              <Link href="/settings">
                <Settings className="h-4 w-4 hover:animate-spin" />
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
            size="sm"
            className="shrink-0 md:hidden text-white hover:text-yellow-300 hover:bg-white/20 h-8 w-8 transition-all duration-300 transform hover:scale-110 active:scale-95"
          >
            <PanelLeft className="h-4 w-4 hover:animate-pulse" />
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="flex flex-col p-0 bg-gradient-to-b from-purple-600 via-blue-600 to-cyan-500 border-r-purple-300/30 backdrop-blur-md shadow-2xl">
           <div className="flex h-12 items-center border-b border-white/20 px-4">
              <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-white">
                <BookCopy className="h-5 w-5 animate-pulse" />
                <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">AcadeShare</span>
              </Link>
            </div>
            <nav className="grid gap-2 text-lg font-medium p-4">
              {[...navLinks, { href: '/upload', label: 'Upload', icon: Upload }].map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-4 rounded-xl px-3 py-2 transition-all duration-300 transform hover:scale-105 active:scale-95 hover:shadow-lg",
                    pathname === href ? 'text-yellow-300 bg-white/20 shadow-lg shadow-yellow-300/30' : 'text-white/90 hover:text-white hover:bg-white/10'
                  )}
                >
                  <Icon className={cn("h-5 w-5", pathname === href ? "animate-bounce" : "")} />
                  {label}
                </Link>
              ))}
            </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
