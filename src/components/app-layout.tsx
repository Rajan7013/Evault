import type { ReactNode } from 'react';
import { Header } from '@/components/header';
import { AppSidebar } from '@/components/app-sidebar';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-card/80 backdrop-blur-sm md:block">
        <AppSidebar />
      </div>
      <div className="flex flex-col">
        <Header />
        <main className="flex flex-1 flex-col gap-6 p-6 lg:gap-8 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
