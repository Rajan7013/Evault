'use client';

import { useState, useEffect } from 'react';
import { useAuthContext } from '@/lib/auth-provider';
import { getDocuments } from '@/lib/documents';
import { supabase } from '@/lib/supabase';
import { Document } from '@/lib/types';
import { DocumentCard } from './document-card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { 
  User, 
  Mail, 
  Calendar, 
  FileText, 
  Eye, 
  Download, 
  ThumbsUp,
  Edit2,
  Save,
  X
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

export function UserProfile() {
  const { user } = useAuthContext();
  const [userDocuments, setUserDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [displayName, setDisplayName] = useState('');
  const [updating, setUpdating] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      setDisplayName(user.user_metadata?.display_name || '');
      loadUserDocuments();
    }
  }, [user]);

  const loadUserDocuments = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('documents')
        .select('*')
        .eq('uploader_id', user.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setUserDocuments(data as Document[]);
    } catch (error) {
      console.error('Error loading user documents:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to load your documents.',
      });
    } finally {
      setLoading(false);
    }
  };

  const updateProfile = async () => {
    if (!user || !displayName.trim()) return;

    setUpdating(true);
    try {
      const { error } = await supabase.auth.updateUser({
        data: { display_name: displayName.trim() }
      });

      if (error) throw error;

      // Update documents with new name
      await supabase
        .from('documents')
        .update({ uploader_name: displayName.trim() })
        .eq('uploader_id', user.id);

      setEditing(false);
      toast({
        title: 'Profile Updated',
        description: 'Your profile has been updated successfully.',
      });
      
      // Reload documents to reflect changes
      loadUserDocuments();
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: error.message,
      });
    } finally {
      setUpdating(false);
    }
  };

  const stats = {
    totalDocuments: userDocuments.length,
    totalViews: userDocuments.reduce((sum, doc) => sum + doc.views, 0),
    totalDownloads: userDocuments.reduce((sum, doc) => sum + doc.downloads, 0),
    totalLikes: userDocuments.reduce((sum, doc) => sum + doc.likes + doc.loves + doc.happy, 0),
  };

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">Please log in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-start gap-6">
            <Avatar className="h-24 w-24">
              <AvatarImage 
                src={`https://api.dicebear.com/8.x/initials/svg?seed=${encodeURIComponent(user.user_metadata?.display_name || user.email || '')}`} 
              />
              <AvatarFallback className="text-2xl">
                {(user.user_metadata?.display_name || user.email || 'U').charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>

            <div className="flex-1 space-y-4">
              <div className="space-y-2">
                {editing ? (
                  <div className="flex items-center gap-2">
                    <Input
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Enter display name"
                      className="max-w-sm"
                    />
                    <Button 
                      size="sm" 
                      onClick={updateProfile}
                      disabled={updating || !displayName.trim()}
                    >
                      {updating ? <Save className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      onClick={() => {
                        setEditing(false);
                        setDisplayName(user.user_metadata?.display_name || '');
                      }}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <h1 className="text-2xl font-bold">
                      {user.user_metadata?.display_name || user.email}
                    </h1>
                    <Button size="sm" variant="ghost" onClick={() => setEditing(true)}>
                      <Edit2 className="h-4 w-4" />
                    </Button>
                  </div>
                )}

                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Mail className="h-4 w-4" />
                    <span className="text-sm">{user.email}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    <span className="text-sm">
                      Joined {formatDistanceToNow(new Date(user.created_at), { addSuffix: true })}
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-2xl font-bold">
                    <FileText className="h-5 w-5" />
                    {stats.totalDocuments}
                  </div>
                  <p className="text-sm text-muted-foreground">Documents</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-2xl font-bold">
                    <Eye className="h-5 w-5" />
                    {stats.totalViews}
                  </div>
                  <p className="text-sm text-muted-foreground">Views</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-2xl font-bold">
                    <Download className="h-5 w-5" />
                    {stats.totalDownloads}
                  </div>
                  <p className="text-sm text-muted-foreground">Downloads</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 text-2xl font-bold">
                    <ThumbsUp className="h-5 w-5" />
                    {stats.totalLikes}
                  </div>
                  <p className="text-sm text-muted-foreground">Reactions</p>
                </div>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* User Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="h-5 w-5" />
            My Documents ({userDocuments.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton key={i} className="h-80 w-full" />
              ))}
            </div>
          ) : userDocuments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {userDocuments.map((document) => (
                <DocumentCard key={document.id} document={document} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 space-y-4">
              <FileText className="h-16 w-16 mx-auto text-muted-foreground" />
              <div>
                <h3 className="text-lg font-medium">No documents yet</h3>
                <p className="text-muted-foreground">
                  Start sharing your knowledge by uploading your first document
                </p>
              </div>
              <Button asChild>
                <a href="/upload">Upload Document</a>
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}