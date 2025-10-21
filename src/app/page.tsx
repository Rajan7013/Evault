'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { DocumentCard } from '@/components/document-card';
import { useAuthContext } from '@/lib/auth-provider';
import { getHomeStats, getTrendingDocuments, getRecentDocuments } from '@/lib/documents';
import type { Document } from '@/lib/types';
import { 
  Upload, 
  Search, 
  TrendingUp, 
  FileText, 
  Users, 
  Download,
  Eye,
  Heart,
  Star
} from 'lucide-react';

export default function Home() {
  const [recentDocuments, setRecentDocuments] = useState<Document[]>([]);
  const [trendingDocuments, setTrendingDocuments] = useState<Document[]>([]);
  const [stats, setStats] = useState({ totalDocuments: 0, totalViews: 0, totalDownloads: 0, activeUsers: 0 });
  const { user, signIn } = useAuthContext();
  
  const testLogin = async () => {
    console.log('Testing login with provided credentials...');
    try {
      const result = await signIn('rajanprasaila@gmail.com', 'Rajan123@');
      console.log('Test login result:', result);
    } catch (error) {
      console.error('Test login error:', error);
    }
  };

  useEffect(() => {
    loadHomeData();
  }, []);

  const loadHomeData = async () => {
    try {
      const [statsData, trendingDocs, recentDocs] = await Promise.all([
        getHomeStats(),
        getTrendingDocuments(6),
        getRecentDocuments(8)
      ]);
      
      setStats(statsData);
      setTrendingDocuments(trendingDocs);
      setRecentDocuments(recentDocs);
    } catch (error) {
      console.error('Error loading home data:', error);
    }
  };

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Hero Section */}
        <div className="text-center py-8 bg-gradient-to-br from-purple-50 via-blue-50 to-cyan-50 dark:from-purple-900/20 dark:via-blue-900/20 dark:to-cyan-900/20 rounded-xl border border-purple-200/50 shadow-lg animate-gradient-x">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-600 bg-clip-text text-transparent mb-3 animate-text-shimmer">
            🎓 Welcome to AcadeShare
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 max-w-xl mx-auto px-4">
            Share and discover academic documents. Connect, learn, and grow.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild className="bg-gradient-to-r from-purple-500 to-blue-600 hover:from-purple-600 hover:to-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              <Link href="/upload">
                <Upload className="h-4 w-4 mr-2" />
                Upload Document
              </Link>
            </Button>
            <Button asChild variant="outline" className="border-purple-300 text-purple-600 hover:bg-purple-50 shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1">
              <Link href="/search">
                <Search className="h-4 w-4 mr-2" />
                Explore Documents
              </Link>
            </Button>
            {!user && (
              <Button onClick={testLogin} variant="outline" className="border-red-300 text-red-600 hover:bg-red-50">
                🧪 Test Login
              </Button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Documents', value: stats.totalDocuments, color: 'from-blue-500 to-purple-600', emoji: '📚' },
            { label: 'Views', value: stats.totalViews, color: 'from-green-500 to-emerald-600', emoji: '👀' },
            { label: 'Downloads', value: stats.totalDownloads, color: 'from-orange-500 to-red-600', emoji: '⬇️' },
            { label: 'Users', value: stats.activeUsers, color: 'from-pink-500 to-rose-600', emoji: '👥' }
          ].map((stat, index) => (
            <Card key={index} className={`bg-gradient-to-br ${stat.color} text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 group cursor-pointer animate-pulse-glow`}>
              <CardContent className="p-4 text-center">
                <div className="text-2xl mb-2 group-hover:animate-bounce transition-transform duration-300">{stat.emoji}</div>
                <div className="text-xl font-bold mb-1">{typeof stat.value === 'number' ? stat.value.toLocaleString() : stat.value}</div>
                <div className="text-xs opacity-90">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        {user && (
          <Card className="bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 border border-indigo-200/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400">
                <Star className="h-5 w-5" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                <Button asChild variant="outline" className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 border-purple-200 hover:bg-purple-50 text-xs sm:text-sm">
                  <Link href="/favorites">
                    <Heart className="h-5 w-5 sm:h-6 sm:w-6 text-red-500" />
                    My Favorites
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 border-blue-200 hover:bg-blue-50 text-xs sm:text-sm">
                  <Link href="/search">
                    <Search className="h-5 w-5 sm:h-6 sm:w-6 text-blue-500" />
                    Search Docs
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 border-green-200 hover:bg-green-50 text-xs sm:text-sm">
                  <Link href="/profile">
                    <Users className="h-5 w-5 sm:h-6 sm:w-6 text-green-500" />
                    My Profile
                  </Link>
                </Button>
                <Button asChild variant="outline" className="h-16 sm:h-20 flex-col gap-1 sm:gap-2 border-orange-200 hover:bg-orange-50 text-xs sm:text-sm">
                  <Link href="/upload">
                    <Upload className="h-5 w-5 sm:h-6 sm:w-6 text-orange-500" />
                    Upload New
                  </Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Trending Documents */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange-500" />
              🔥 Trending Documents
            </CardTitle>
            <Button asChild variant="outline" size="sm">
              <Link href="/documents">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-3">
              {trendingDocuments.map((document) => (
                <DocumentCard key={document.id} document={document} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Documents */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-blue-500" />
              📅 Recently Added
            </CardTitle>
            <Button asChild variant="outline" size="sm">
              <Link href="/documents">View All</Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8 gap-2 sm:gap-3">
              {recentDocuments.map((document) => (
                <DocumentCard key={document.id} document={document} />
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        {!user && (
          <Card className="bg-gradient-to-r from-purple-500 via-blue-600 to-cyan-500 text-white">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4">Join AcadeShare Community Today!</h3>
              <p className="text-lg mb-6 opacity-90">Start sharing and discovering amazing academic content</p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                <Button asChild size="lg" className="bg-white text-purple-600 hover:bg-gray-100 w-full sm:w-auto">
                  <Link href="/signup">Sign Up Free</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-white text-white hover:bg-white/10 w-full sm:w-auto">
                  <Link href="/login">Login</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </AppLayout>
  );
}