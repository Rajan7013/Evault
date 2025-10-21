import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/lib/auth-provider';
import { QueryProvider } from '@/lib/query-client';
import '@/lib/error-suppression';

const inter = Inter({ 
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: 'AcadeShare',
  description: 'A platform for sharing academic and professional documents.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <AuthProvider>
          <QueryProvider>
            {children}
          </QueryProvider>
        </AuthProvider>
        <Toaster />
      </body>
    </html>
  );
}
