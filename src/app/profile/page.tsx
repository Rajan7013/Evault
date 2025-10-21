'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { AppLayout } from '@/components/app-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DocumentCard } from '@/components/document-card';
import { useAuthContext } from '@/lib/auth-provider';
import { getUserDocuments } from '@/lib/documents';
import type { Document } from '@/lib/types';
import { 
  User, 
  FileText, 
  Heart, 
  Download, 
  Eye, 
  Calendar,
  Award,
  TrendingUp,
  Edit,
  Upload
} from 'lucide-react';

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState('overview');
  const [userDocuments, setUserDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [profilePicture, setProfilePicture] = useState<string>('');
  const { user } = useAuthContext();

  useEffect(() => {
    if (user) {
      const savedPicture = localStorage.getItem(`profile_picture_${user.id}`);
      if (savedPicture) {
        setProfilePicture(savedPicture);
      }
    }
  }, [user?.id]);

  useEffect(() => {
    if (user) {
      loadUserDocuments();
    }
  }, [user]);

  const loadUserDocuments = async () => {
    if (!user) return;
    try {
      const docs = await getUserDocuments(user.id);
      setUserDocuments(docs);
    } catch (error) {
      console.error('Error loading user documents:', error);
    } finally {
      setLoading(false);
    }
  };

  const userStats = {
    documentsUploaded: userDocuments.length,
    totalViews: userDocuments.reduce((sum, doc) => sum + doc.views, 0),
    totalDownloads: userDocuments.reduce((sum, doc) => sum + doc.downloads, 0),
    totalLikes: userDocuments.reduce((sum, doc) => sum + doc.likes + doc.loves + doc.happy, 0),
    joinedDate: user?.created_at ? new Date(user.created_at) : new Date()
  };

  if (!user) {
    return (
      <AppLayout>
        <div className="max-w-6xl mx-auto p-6 text-center">
          <h1 className="text-2xl font-bold text-gray-600">Please log in to view your profile</h1>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <Card className="mb-6 bg-gradient-to-br from-white via-purple-50/30 to-blue-50/30 dark:from-gray-800 dark:via-purple-900/30 dark:to-blue-900/30 shadow-2xl border border-purple-200/50 overflow-hidden">
          <div className="bg-gradient-to-r from-purple-500 via-blue-600 to-cyan-500 h-32 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-cyan-600/20 animate-gradient-x"></div>
          </div>
          <CardContent className="p-6 -mt-16 relative">
            <div className="flex items-end gap-6">
              <div className="relative group">
                <Avatar className="h-32 w-32 ring-8 ring-white dark:ring-gray-800 shadow-2xl group-hover:ring-purple-400 transition-all duration-500 transform group-hover:scale-110">
                  <AvatarImage src={profilePicture || user.user_metadata?.avatar_url || `https://api.dicebear.com/8.x/initials/svg?seed=${(user as any)._internal?.email || 'user'}`} />
                  <AvatarFallback className="bg-gradient-to-r from-purple-400 to-blue-500 text-white text-4xl font-bold">
                    {(user.user_metadata?.display_name || (user as any)._internal?.email || 'U')?.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <Button size="sm" className="absolute -bottom-2 -right-2 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
              
              <div className="flex-1 pb-4">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-700 to-blue-700 bg-clip-text text-transparent mb-2">
                  {user.user_metadata?.display_name || (user as any)._internal?.email?.split('@')[0] || 'User'}
                </h1>
                <p className="text-gray-600 dark:text-gray-300 mb-4">
                  📧 {user.email} • 🎓 {user.user_metadata?.branch || 'Student'}
                </p>
                <div className="flex gap-2">
                  <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white animate-pulse">
                    🏆 Top Contributor
                  </Badge>
                  <Badge variant="outline" className="border-purple-300 text-purple-600 bg-purple-50">
                    📚 {userStats.documentsUploaded} Documents
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {[
            { label: 'Documents', value: userStats.documentsUploaded, icon: FileText, color: 'from-blue-500 to-purple-600', emoji: '📄' },
            { label: 'Total Views', value: userStats.totalViews, icon: Eye, color: 'from-green-500 to-emerald-600', emoji: '👀' },
            { label: 'Downloads', value: userStats.totalDownloads, icon: Download, color: 'from-orange-500 to-red-600', emoji: '⬇️' },
            { label: 'Likes', value: userStats.totalLikes, icon: Heart, color: 'from-pink-500 to-rose-600', emoji: '❤️' }
          ].map((stat, index) => (
            <Card key={index} className={`bg-gradient-to-br ${stat.color} text-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 hover:rotate-1 group cursor-pointer`}>
              <CardContent className="p-4 text-center">
                <div className="text-3xl mb-2 group-hover:animate-bounce">{stat.emoji}</div>
                <div className="text-2xl font-bold mb-1 group-hover:animate-pulse">{stat.value.toLocaleString()}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="mb-6 flex gap-4">
          <Button asChild className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <Link href="/downloads">
              <Download className="h-4 w-4 mr-2" />
              My Downloads
            </Link>
          </Button>
          <Button asChild variant="outline" className="border-green-500 text-green-600 hover:bg-gradient-to-r hover:from-green-500 hover:to-emerald-600 hover:text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
            <Link href="/upload">
              <Upload className="h-4 w-4 mr-2" />
              Upload Document
            </Link>
          </Button>
        </div>

        {/* Profile Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-gradient-to-r from-purple-100 to-blue-100 dark:from-purple-800 dark:to-blue-800 shadow-lg">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              <TrendingUp className="h-4 w-4 mr-2" />
              Overview
            </TabsTrigger>
            <TabsTrigger value="documents" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              <FileText className="h-4 w-4 mr-2" />
              My Documents
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-purple-500 data-[state=active]:to-blue-600 data-[state=active]:text-white transition-all duration-300 transform hover:scale-105">
              <Award className="h-4 w-4 mr-2" />
              Achievements
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card className="bg-gradient-to-br from-white via-green-50/30 to-emerald-50/30 shadow-xl border border-green-200/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <CardHeader className="bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-t-lg">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    Member Since
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <p className="text-2xl font-bold text-green-600">
                    {userStats.joinedDate.toLocaleDateString('en-US', { 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="text-gray-600 mt-2">🎉 Welcome to AcadeShare!</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 shadow-xl border border-purple-200/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
                <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-t-lg">
                  <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5" />
                    Activity Summary
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>📈 Avg. Views per Document:</span>
                      <span className="font-bold text-purple-600">{userStats.documentsUploaded > 0 ? Math.round(userStats.totalViews / userStats.documentsUploaded) : 0}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>⭐ Engagement Rate:</span>
                      <span className="font-bold text-purple-600">{userStats.totalViews > 0 ? Math.round((userStats.totalLikes / userStats.totalViews) * 100) : 0}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="documents" className="mt-6">
            {userDocuments.length === 0 ? (
              <Card className="bg-gradient-to-br from-white via-gray-50 to-blue-50 shadow-xl border-2 border-dashed border-gray-300">
                <CardContent className="p-12 text-center">
                  <FileText className="h-16 w-16 mx-auto text-gray-400 mb-4 animate-pulse" />
                  <h3 className="text-lg font-semibold text-gray-600 mb-2">No documents yet</h3>
                  <p className="text-gray-500">Upload your first document to get started.</p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-8 gap-2">
                {userDocuments.map((document) => (
                  <DocumentCard key={document.id} document={document} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="achievements" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: '🏆 Top Contributor', desc: 'Uploaded 20+ documents', unlocked: true, color: 'from-yellow-400 to-orange-500' },
                { title: '❤️ Community Favorite', desc: 'Received 50+ likes', unlocked: true, color: 'from-pink-400 to-red-500' },
                { title: '📈 Trending Creator', desc: 'Document reached 1000+ views', unlocked: true, color: 'from-green-400 to-emerald-500' },
                { title: '🎯 Consistent Uploader', desc: 'Upload documents for 30 days', unlocked: false, color: 'from-gray-400 to-gray-500' },
                { title: '🌟 Super Star', desc: 'Reach 10,000 total views', unlocked: false, color: 'from-gray-400 to-gray-500' },
                { title: '👑 Legend', desc: 'Upload 100+ documents', unlocked: false, color: 'from-gray-400 to-gray-500' }
              ].map((achievement, index) => (
                <Card key={index} className={`bg-gradient-to-br ${achievement.color} text-white shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:scale-110 hover:-translate-y-2 ${achievement.unlocked ? 'animate-pulse-slow' : 'opacity-60'} group cursor-pointer`}>
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4 group-hover:animate-bounce">
                      {achievement.unlocked ? achievement.title.split(' ')[0] : '🔒'}
                    </div>
                    <h3 className="font-bold text-lg mb-2">{achievement.title.split(' ').slice(1).join(' ')}</h3>
                    <p className="text-sm opacity-90">{achievement.desc}</p>
                    {achievement.unlocked && (
                      <Badge className="mt-3 bg-white/20 text-white animate-pulse">
                        ✅ Unlocked
                      </Badge>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}