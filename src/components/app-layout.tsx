import type { ReactNode } from 'react';
import { Header } from '@/components/header';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen w-full bg-background">
      <div className="flex flex-col">
        <Header />
        <main className="flex flex-1 flex-col gap-6 p-6 lg:gap-8 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
